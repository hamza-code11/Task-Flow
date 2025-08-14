import { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="https://freelogopng.com/images/all_img/1664536987alight-motion-logo-transparent.png"
            alt="Task Flow"
            className="w-8 h-8 object-contain"
            {...props}
        />
    );
}
