'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { User, BookOpen } from 'lucide-react';
import { useForm } from '@tanstack/react-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import Logo from '@/components/layout/logo';
import { FormField } from '../form/form-field';
import { registerSchema } from '@/schema';
import { signUp } from '@/lib/auth-client';

type Role = 'STUDENT' | 'TUTOR';

const RegisterForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get('role') === 'tutor' ? 'TUTOR' : 'STUDENT';

  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>(defaultRole);

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    onSubmit: async ({ value }) => {
      console.log(value);

      if (value.password !== value.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }

      if (value.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }

      setIsLoading(true);

      try {
        const result = await signUp.email(
          {
            email: value.email,
            password: value.password,
            name: value.name,
          },
          {
            body: {
              role: selectedRole,
            },
          }
        );

        if (result.error) {
          toast.error(result.error.message || 'Registration failed');
          return;
        }

        toast.success('Account created successfully!');

        if (selectedRole === 'TUTOR') {
          router.push('/tutor/profile');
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
          <CardTitle className='text-2xl'>Create your account</CardTitle>
          <CardDescription>Join SkillBridge today</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Role Selection */}
          <div className='grid grid-cols-2 gap-3 mb-6'>
            <button
              type='button'
              onClick={() => setSelectedRole('STUDENT')}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedRole === 'STUDENT'
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
            >
              <User
                className={`h-6 w-6 mb-2 ${
                  selectedRole === 'STUDENT' ? 'text-primary' : 'text-muted-foreground'
                }`}
              />
              <div className='font-medium'>Student</div>
              <div className='text-xs text-muted-foreground'>Find tutors & learn</div>
            </button>
            <button
              type='button'
              onClick={() => setSelectedRole('TUTOR')}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedRole === 'TUTOR'
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
            >
              <BookOpen
                className={`h-6 w-6 mb-2 ${
                  selectedRole === 'TUTOR' ? 'text-primary' : 'text-muted-foreground'
                }`}
              />
              <div className='font-medium'>Tutor</div>
              <div className='text-xs text-muted-foreground'>Teach & earn</div>
            </button>
          </div>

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
              name='name'
              label='Full Name'
              type='text'
              placeholder='John Doe'
              validator={registerSchema.shape.name}
            />

            <FormField
              form={form}
              name='email'
              label='Email'
              type='email'
              placeholder='you@example.com'
              validator={registerSchema.shape.email}
            />

            <FormField
              form={form}
              name='password'
              label='Password'
              type='password'
              placeholder='password'
              validator={registerSchema.shape.password}
            />

            <FormField
              form={form}
              name='confirmPassword'
              label='Confirm Password'
              type='password'
              placeholder='password'
              validator={registerSchema.shape.confirmPassword}
            />

            <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
              {([canSubmit, isSubmitting]) => (
                <Button type='submit' className='w-full' disabled={!canSubmit || isLoading}>
                  {isLoading || isSubmitting
                    ? 'Creating account...'
                    : `Sign up as ${selectedRole === 'TUTOR' ? 'Tutor' : 'Student'}`}
                </Button>
              )}
            </form.Subscribe>
          </form>

          <p className='mt-4 text-xs text-center text-muted-foreground'>
            By signing up, you agree to our{' '}
            <Link href='/terms' className='text-primary hover:underline'>
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href='/privacy' className='text-primary hover:underline'>
              Privacy Policy
            </Link>
          </p>

          <div className='mt-6 text-center text-sm'>
            Already have an account?{' '}
            <Link href='/login' className='text-primary hover:underline'>
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterForm;
