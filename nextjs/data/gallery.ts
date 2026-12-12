export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

export interface GalleryVideo {
  id: string;
  src: string;
  title: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'p01', src: '/gallery/photos/photo-01.jpg', alt: 'Buttery Nails custom manicure set 1' },
  { id: 'p02', src: '/gallery/photos/photo-02.jpg', alt: 'Buttery Nails custom manicure set 2' },
  { id: 'p03', src: '/gallery/photos/photo-03.jpg', alt: 'Buttery Nails custom manicure set 3' },
  { id: 'p04', src: '/gallery/photos/photo-04.jpg', alt: 'Buttery Nails custom manicure set 4' },
  { id: 'p05', src: '/gallery/photos/photo-05.png', alt: 'Buttery Nails custom manicure set 5' },
  { id: 'p06', src: '/gallery/photos/photo-06.jpg', alt: 'Buttery Nails custom manicure set 6' },
  { id: 'p07', src: '/gallery/photos/photo-07.jpg', alt: 'Buttery Nails custom manicure set 7' },
  { id: 'p08', src: '/gallery/photos/photo-08.jpg', alt: 'Buttery Nails custom manicure set 8' },
  { id: 'p09', src: '/gallery/photos/photo-09.jpg', alt: 'Buttery Nails custom manicure set 9' },
  { id: 'p10', src: '/gallery/photos/photo-10.jpg', alt: 'Buttery Nails custom manicure set 10' },
  { id: 'p11', src: '/gallery/photos/photo-11.jpg', alt: 'Buttery Nails custom manicure set 11' },
  { id: 'p12', src: '/gallery/photos/photo-12.jpg', alt: 'Buttery Nails custom manicure set 12' },
  { id: 'p13', src: '/gallery/photos/photo-13.jpg', alt: 'Buttery Nails custom manicure set 13' },
  { id: 'p14', src: '/gallery/photos/photo-14.jpg', alt: 'Buttery Nails custom manicure set 14' },
  { id: 'p15', src: '/gallery/photos/photo-15.jpg', alt: 'Buttery Nails custom manicure set 15' },
  { id: 'p16', src: '/gallery/photos/photo-16.jpg', alt: 'Buttery Nails custom manicure set 16' },
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  { id: 'v01', src: '/gallery/videos/video-01.mp4', title: 'Nail Reel 01' },
  { id: 'v02', src: '/gallery/videos/video-02.mp4', title: 'Nail Reel 02' },
  { id: 'v03', src: '/gallery/videos/video-03.mp4', title: 'Nail Reel 03' },
  { id: 'v04', src: '/gallery/videos/video-04.mp4', title: 'Nail Reel 04' },
  { id: 'v05', src: '/gallery/videos/video-05.mp4', title: 'Nail Reel 05' },
  { id: 'v06', src: '/gallery/videos/video-06.mp4', title: 'Nail Reel 06' },
  { id: 'v07', src: '/gallery/videos/video-07.mp4', title: 'Nail Reel 07' },
  { id: 'v08', src: '/gallery/videos/video-08.mp4', title: 'Nail Reel 08' },
];
