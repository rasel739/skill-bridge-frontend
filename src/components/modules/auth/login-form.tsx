'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from '@tanstack/react-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { signIn } from '@/lib/auth-client';
import { toast } from 'sonner';
import Logo from '@/components/layout/logo';
import { FormField } from '../form/form-field';
import { loginSchema } from '@/schema';

const LoginForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    onSubmit: async ({ value }) => {
      console.log(value);
      setIsLoading(true);

      try {
        const result = await signIn.email({
          email: value.email,
          password: value.password,
        });

        if (result.error) {
          toast.error(result.error.message || 'Invalid credentials');
          return;
        }

        toast.success('Welcome back!');

        // Redirect based on role
        const user = result.data?.user as { role?: string } | undefined;
        if (user?.role === 'ADMIN') {
          router.push('/admin');
        } else if (user?.role === 'TUTOR') {
          router.push('/tutor/dashboard');
        } else {
          router.push('/dashboard');
        }
      } catch (error) {
        toast.error('An error occurred. Please try again.');
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className='min-h-[80vh] flex items-center justify-center px-4 py-12'>
      <Card className='w-full max-w-md'>
        <CardHeader className='text-center'>
          <div className='flex justify-center mb-4'>
            <div className='flex h-12 w-12 items-center justify-center'>
              <Logo />
            </div>
          </div>
          <CardTitle className='text-2xl'>Welcome back</CardTitle>
          <CardDescription>Sign in to your SkillBridge account</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className='space-y-4'
          >
            <FormField
              form={form}
              name='email'
              label='Email'
              type='email'
              placeholder='you@example.com'
              validator={loginSchema.shape.email}
            />

            <FormField
              form={form}
              name='password'
              label='Password'
              type={showPassword ? 'text' : 'password'}
              placeholder='password'
              validator={loginSchema.shape.password}
              rightElement={
                <div className='space-y-2'>
                  <div className='flex items-center justify-between'>
                    <Link href='/forgot-password' className='text-sm text-primary hover:underline'>
                      Forgot password?
                    </Link>
                  </div>
                  <div className='relative '>
                    <button
                      type='button'
                      onClick={() => setShowPassword(!showPassword)}
                      className='z-50 absolute right-3 top-7 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer'
                    >
                      {showPassword ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
                    </button>
                  </div>
                </div>
              }
            />

            <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
              {([canSubmit, isSubmitting]) => (
                <Button type='submit' className='w-full' disabled={!canSubmit || isLoading}>
                  {isLoading || isSubmitting ? 'Signing in...' : 'Sign In'}
                </Button>
              )}
            </form.Subscribe>
          </form>

          <div className='mt-6 text-center text-sm'>
            Don&apos;t have an account?{' '}
            <Link href='/register' className='text-primary hover:underline'>
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;
