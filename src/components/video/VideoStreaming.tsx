import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Player } from 'shaka-player';
import { useAppDispatch } from '@/store/hooks';
import { toggleVideoScreen } from '@/store/videoScreen';

interface Props {
  src: string;
}

export const VideoStreaming = ({ src}: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const dispatch = useAppDispatch()

  const [player] = useState<Player>(() => new Player());

  useEffect(() => {
    if (videoRef.current) {
        player.attach(videoRef.current)
    }
  }, []);

  useEffect(() => {
    try{
        player.load(src)
        console.log("Shaka loaded successfully")
    }
    catch(e){
        console.log("Shaka failed to load", e) 
    }
  }, [src, player]);

    return (
    <div className='relative h-screen'>
    <video ref={videoRef} autoPlay controls className="object-cover h-screen w-full" />
    <X className='absolute top-3 right-3 cursor-pointer' onClick={() => dispatch(toggleVideoScreen())} />
    </div>
    );
};


