import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import styles from './ui/home.module.css';
import { lusitana } from './ui/font';


export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6 bg-[#0f111a] text-[#f1f3f7]">
      <div className={styles.shape} />
      {/* Header / Logo */}
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-gradient-to-r from-indigo-600 via-blue-700 to-blue-900 p-4 md:h-40">
        <span className="text-2xl font-bold tracking-tight">Web3AI</span>
        {/* Optionally, drop in your custom logo component */}
      </div>

      <div className="mt-4 flex grow flex-col gap-4 md:flex-row">
        <div className="flex flex-col justify-center gap-6 rounded-lg bg-[#191b26] px-6 py-10 md:w-2/5 md:px-14">
          <div className="relative w-0 h-0 border-l-[15px] border-r-[15px] border-b-[26px] border-l-transparent border-r-transparent border-b-[#646cff]" />
          <p className={`${lusitana.className} text-xl md:text-3xl md:leading-normal`}>
            <strong>Welcome to Web3AI.</strong>
            <br />
            Your AI-powered, wallet-connected dashboard for the future of decentralized apps.
          </p>
          <Link
            href="/login"
            className="flex items-center gap-5 self-start rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 md:text-base"
          >
            <span>Log in</span> <ArrowRightIcon className="w-5 md:w-6" />
          </Link>
          {/* Optionally: */}
          {/* <button className="wallet-btn mt-2">Connect Wallet</button> */}
        </div>

        <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
          {/* Hero Images or illustrations */}
          {/* If you don't have images yet, comment out the Image components */}
          {/* <Image
            src="/hero-desktop.png"
            width={1000}
            height={760}
            className="hidden md:block rounded-lg"
            alt="Web3AI dashboard desktop"
          />
          <Image
            src="/hero-mobile.png"
            width={560}
            height={620}
            className="block md:hidden rounded-lg"
            alt="Web3AI dashboard mobile"
          /> */}
          <div className="w-full h-[340px] md:h-[440px] rounded-lg bg-gradient-to-br from-[#22263b] to-[#181a24] flex items-center justify-center text-2xl text-blue-400 font-bold opacity-80">
            {/* Placeholder if no hero image */}
            Future of AI + Web3
          </div>
        </div>
      </div>
    </main>
  );
}
