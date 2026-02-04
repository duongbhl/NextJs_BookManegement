'use client'
import { useRouter } from 'next/navigation';


const Youtube_Page = () => {

  const router = useRouter()

  const navigate = (des: string) => {
    router.push(des);
  }
  return (
    <>
        <div>Youtube_Page</div>
        <button onClick={() => navigate('/facebook')}>Facebook-Page</button>
        <br />
        <button onClick={() => navigate('/tiktok')}>Tiktok-Page</button>
    </>


  )
}

export default Youtube_Page