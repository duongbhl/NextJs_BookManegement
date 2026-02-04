import Image from "next/image";

export default function Home() {
  return (
    <div className="m-9">
      <ul className="list-disc list-inside">
        <li><a href="/youtube">Youtube</a></li>
        <li><a href="/facebook">Facebook</a></li>
        <li><a href="/tiktok">tiktok</a></li>
      </ul>
    </div>
    
  );
}
