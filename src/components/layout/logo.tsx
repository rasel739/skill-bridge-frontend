'use client';

import Image from 'next/image';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href='/' className='flex items-center gap-2'>
      <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
        <Image width={96} height={96} src='/skill-bridge-logo.svg' alt='Skill_Bridge_Logo' />
      </div>
      <span className='text-xl font-bold gradient-text'>SkillBridge</span>
    </Link>
  );
};

export default Logo;
