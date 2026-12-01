$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class PhuongAnhTrial {
 public static byte[] Read(Bitmap b) {
  var d=b.LockBits(new Rectangle(0,0,b.Width,b.Height),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
  try { var a=new byte[b.Width*b.Height*4]; Marshal.Copy(d.Scan0,a,0,a.Length); return a; } finally {b.UnlockBits(d);}
 }
 public static void Save(byte[] a,int w,int h,string path) {
  using(var b=new Bitmap(w,h,PixelFormat.Format32bppArgb)) {
   var d=b.LockBits(new Rectangle(0,0,w,h),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb);
   try {Marshal.Copy(a,0,d.Scan0,a.Length);} finally {b.UnlockBits(d);} b.Save(path,ImageFormat.Png);
  }
 }
 static PointF[] poly={new PointF(432,199),new PointF(570,198),new PointF(609,221),new PointF(611,305),new PointF(580,365),new PointF(484,369),new PointF(422,333),new PointF(405,273)};
 static double Weight(int x,int y) {
  bool inside=false; double dist=10000;
  for(int i=0,j=poly.Length-1;i<poly.Length;j=i++) {
   var a=poly[j]; var b=poly[i];
   if((a.Y>y)!=(b.Y>y) && x<(b.X-a.X)*(y-a.Y)/(b.Y-a.Y)+a.X) inside=!inside;
   double vx=b.X-a.X,vy=b.Y-a.Y,t=Math.Max(0,Math.Min(1,((x-a.X)*vx+(y-a.Y)*vy)/(vx*vx+vy*vy)));
   double dx=x-a.X-t*vx,dy=y-a.Y-t*vy; dist=Math.Min(dist,Math.Sqrt(dx*dx+dy*dy));
  }
  if(!inside)return 0; double u=Math.Min(1,dist/12);return u*u*(3-2*u);
 }
 public static long[] Run(string neutral,string laugh,string output) {
  using(var b=new Bitmap(neutral))using(var e=new Bitmap(laugh)) {
   int w=b.Width,h=b.Height;if(w!=1024||h!=1536||e.Size!=b.Size)throw new Exception("Unexpected size");
   var original=Read(b);var expression=Read(e);var clean=(byte[])original.Clone();
   // Preserve source alpha: threshold cleanup broke fine hair in trial v001.
   // Source composites already show no broad halo on light/dark backgrounds.
   long removed=0;
   var trial=(byte[])clean.Clone();long faceChanged=0;
   for(int y=198;y<=369;y++)for(int x=405;x<=611;x++){double t=Weight(x,y);if(t<=0)continue;int i=(y*w+x)*4;for(int c=0;c<3;c++)trial[i+c]=(byte)Math.Round(clean[i+c]*(1-t)+expression[i+c]*t);if(trial[i]!=clean[i]||trial[i+1]!=clean[i+1]||trial[i+2]!=clean[i+2])faceChanged++;}
   Save(clean,w,h,System.IO.Path.Combine(output,"phuong-anh-sprite-neutral-trial-v002.png"));
   string target=System.IO.Path.Combine(output,"phuong-anh-sprite-laugh-trial-v002.png");Save(trial,w,h,target);
   using(var saved=new Bitmap(target)){var actual=Read(saved);for(int i=0;i<w*h;i++){if(actual[i*4+3]!=clean[i*4+3])throw new Exception("Alpha differs");if(Weight(i%w,i/w)==0)for(int c=0;c<4;c++)if(actual[i*4+c]!=clean[i*4+c])throw new Exception("Changed outside mask");}}
   return new long[]{removed,faceChanged};
  }
 }
}
'@
$root = (Resolve-Path (Join-Path $PSScriptRoot '../characters/phuong-anh/sprites')).Path
$output = Join-Path $root 'stable-trial-v002'
if (Test-Path -LiteralPath $output) { throw 'Output exists; keep previous trial.' }
$neutral = Join-Path $root 'phuong-anh-sprite-neutral-v002.png'
$laugh = Join-Path $root 'phuong-anh-sprite-laugh-v001.png'
$before = @((Get-FileHash $neutral).Hash,(Get-FileHash $laugh).Hash)
New-Item -ItemType Directory -Path $output | Out-Null
$stats = [PhuongAnhTrial]::Run($neutral,$laugh,$output)
if ((Get-FileHash $neutral).Hash -ne $before[0] -or (Get-FileHash $laugh).Hash -ne $before[1]) { throw 'Source changed' }
[pscustomobject]@{ RemovedExteriorAlphaPixels=$stats[0]; ChangedFacePixels=$stats[1]; OutsideFaceMatchesCleanNeutral=$true; AlphaMatchesCleanNeutral=$true; SourceHashes=$before; Width=1024; Height=1536 } | ConvertTo-Json | Set-Content -Encoding utf8 (Join-Path $output 'verification.json')
$preview = [System.Drawing.Bitmap]::new(1152,1216)
$g = [System.Drawing.Graphics]::FromImage($preview)
try {
 $files = @($neutral,$laugh,(Join-Path $output 'phuong-anh-sprite-laugh-trial-v002.png'))
 for($row=0;$row -lt 2;$row++) {
  $color = if($row -eq 0){[System.Drawing.Color]::FromArgb(245,241,231)}else{[System.Drawing.Color]::FromArgb(32,39,49)}
  $brush=[System.Drawing.SolidBrush]::new($color)
  try {$g.FillRectangle($brush,0,$row*608,1152,608)}finally{$brush.Dispose()}
  for($col=0;$col -lt 3;$col++) {
   $img=[System.Drawing.Bitmap]::new($files[$col])
   try {$g.DrawImage($img,[System.Drawing.Rectangle]::new($col*384,$row*608+32,384,576))}finally{$img.Dispose()}
   $label=@('Neutral source','Laugh source','Laugh trial')[$col]
   $g.DrawString($label,[System.Drawing.SystemFonts]::DefaultFont,[System.Drawing.Brushes]::Gray,[single]($col*384+12),[single]($row*608+8))
  }
 }
 $previewPath = Join-Path $root '../checks/preview-stable-trial-v002.png'
 if (Test-Path -LiteralPath $previewPath) { throw 'Preview exists; keep previous trial.' }
 New-Item -ItemType Directory -Path (Split-Path -Parent $previewPath) -Force | Out-Null
 $preview.Save($previewPath,[System.Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$preview.Dispose()}
Get-Content (Join-Path $output 'verification.json')
