'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, LogOut, LayoutDashboard, BookOpen, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { signOut } from 'better-auth/api';
import { useSession } from '@/lib/auth-client';
import Image from 'next/image';

const publicLinks = [
  { href: '/', label: 'Home' },
  { href: '/tutors', label: 'Find Tutors' },
];

const Header = () => {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = session?.user as {
    id: string;
    name: string;
    email: string;
    image?: string;
    role?: string;
  } | null;

  const getDashboardLink = () => {
    if (!user?.role) return '/dashboard';
    switch (user.role) {
      case 'ADMIN':
        return '/admin';
      case 'TUTOR':
        return '/tutor/dashboard';
      default:
        return '/dashboard';
    }
  };

  const handleSignOut = async () => {
    await signOut();
    window.location.href = '/';
  };

  return (
    <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
      <div className='container mx-auto flex h-16 items-center justify-between px-4'>
        {/* Logo */}
        <Link href='/' className='flex items-center gap-2'>
          <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
            <Image width={96} height={96} src='/skill-bridge-logo.svg' alt='Skill_Bridge_Logo' />
          </div>
          <span className='text-xl font-bold gradient-text'>SkillBridge</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className='hidden md:flex items-center gap-6'>
          {publicLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth */}
        <div className='hidden md:flex items-center gap-4'>
          {isPending ? (
            <div className='h-9 w-24 animate-pulse rounded-md bg-muted' />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' className='relative h-9 w-9 rounded-full'>
                  <Avatar className='h-9 w-9'>
                    <AvatarImage src={user.image || ''} alt={user.name} />
                    <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className='w-56' align='end' forceMount>
                <div className='flex items-center justify-start gap-2 p-2'>
                  <div className='flex flex-col space-y-1 leading-none'>
                    <p className='font-medium'>{user.name}</p>
                    <p className='text-xs text-muted-foreground'>{user.email}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={getDashboardLink()}>
                    <LayoutDashboard className='mr-2 h-4 w-4' />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href='/dashboard/bookings'>
                    <BookOpen className='mr-2 h-4 w-4' />
                    My Bookings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href='/dashboard/profile'>
                    <Settings className='mr-2 h-4 w-4' />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className='mr-2 h-4 w-4' />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href='/login'>
                <Button variant='ghost' size='sm'>
                  Sign In
                </Button>
              </Link>
              <Link href='/register'>
                <Button size='sm'>Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className='md:hidden'>
            <Button variant='ghost' size='icon'>
              {mobileMenuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
            </Button>
          </SheetTrigger>
          <SheetContent side='right' className='w-75 sm:w-100'>
            <nav className='flex flex-col gap-4 mt-8'>
              {publicLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-medium transition-colors hover:text-primary ${
                    pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className='border-t pt-4 mt-4'>
                {user ? (
                  <>
                    <div className='flex items-center gap-3 mb-4'>
                      <Avatar>
                        <AvatarImage src={user.image || ''} alt={user.name} />
                        <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className='font-medium'>{user.name}</p>
                        <p className='text-sm text-muted-foreground'>{user.email}</p>
                      </div>
                    </div>
                    <Link
                      href={getDashboardLink()}
                      onClick={() => setMobileMenuOpen(false)}
                      className='flex items-center gap-2 py-2 text-muted-foreground hover:text-primary'
                    >
                      <LayoutDashboard className='h-4 w-4' />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className='flex items-center gap-2 py-2 text-destructive hover:text-destructive/80'
                    >
                      <LogOut className='h-4 w-4' />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className='flex flex-col gap-2'>
                    <Link href='/login' onClick={() => setMobileMenuOpen(false)}>
                      <Button variant='outline' className='w-full'>
                        Sign In
                      </Button>
                    </Link>
                    <Link href='/register' onClick={() => setMobileMenuOpen(false)}>
                      <Button className='w-full'>Get Started</Button>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
