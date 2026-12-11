import './style.css'; import type {ReactNode} from 'react';
export const metadata={title:'RecycleRewards',description:'Recycle smarter. Earn rewards. Make an impact.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}