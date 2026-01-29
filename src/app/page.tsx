import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowRight, Search } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <div>
        <Header />
        <div className='flex flex-col'>
          {/* Hero Section */}
          <section className='hero-gradient py-20 lg:py-32'>
            <div className='container mx-auto px-4'>
              <div className='max-w-4xl mx-auto text-center'>
                <Badge variant='secondary' className='mb-6'>
                  🎓 Trusted by thousands of learners
                </Badge>
                <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6'>
                  Connect with <span className='gradient-text'>Expert Tutors</span>
                  <br />
                  Learn Anything
                </h1>
                <p className='text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto'>
                  Find the perfect tutor for your learning journey. Browse verified experts, book
                  sessions instantly, and achieve your goals.
                </p>

                {/* Search Bar */}
                <div className='flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-8'>
                  <div className='relative flex-1'>
                    <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground' />
                    <Input
                      placeholder='What do you want to learn?'
                      className='pl-10 h-12 text-base'
                    />
                  </div>
                  <Link href='/tutors'>
                    <Button size='lg' className='h-12 px-8'>
                      Find Tutors
                      <ArrowRight className='ml-2 h-4 w-4' />
                    </Button>
                  </Link>
                </div>

                {/* Quick Category Links */}
                <div className='flex flex-wrap justify-center gap-2'>
                  {/* {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  href={`/tutors?category=${encodeURIComponent(category.name)}`}
                >
                  <Badge
                    variant="outline"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors py-1.5 px-3"
                  >
                    {category.icon} {category.name}
                  </Badge>
                </Link>
              ))}
            </div> */}
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className='py-16 border-b'>
            <div className='container mx-auto px-4'>
              {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div> */}
            </div>
          </section>

          {/* Categories Section */}
          <section className='py-16 lg:py-24'>
            <div className='container mx-auto px-4'>
              <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold mb-4'>Explore Categories</h2>
                <p className='text-muted-foreground max-w-2xl mx-auto'>
                  Browse our wide range of subjects and find the perfect tutor for your learning
                  needs.
                </p>
              </div>

              <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
                {/* {categories.map((category) => (
              <Link
                key={category.id}
                href={`/tutors?category=${encodeURIComponent(category.name)}`}
              >
                <Card className="h-full hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 text-center">
                    <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform">
                      {category.icon}
                    </span>
                    <h3 className="font-semibold mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {category._count?.tutorProfiles || 0} tutors
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))} */}
              </div>
            </div>
          </section>

          {/* Featured Tutors Section */}
          {/* <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Tutors</h2>
              <p className="text-muted-foreground">
                Learn from our top-rated verified tutors
              </p>
            </div>
            <Link href="/tutors">
              <Button variant="outline">
                View All Tutors
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {featuredTutors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredTutors.slice(0, 8).map((tutor) => (
                <TutorCard key={tutor.id} tutor={tutor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No featured tutors available at the moment.
              </p>
            </div>
          )}
        </div>
      </section> */}

          {/* How It Works Section */}
          <section className='py-16 lg:py-24'>
            <div className='container mx-auto px-4'>
              <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold mb-4'>How It Works</h2>
                <p className='text-muted-foreground max-w-2xl mx-auto'>
                  Get started with SkillBridge in three simple steps
                </p>
              </div>

              <div className='grid md:grid-cols-3 gap-8 max-w-4xl mx-auto'>
                {[
                  {
                    step: '1',
                    title: 'Find Your Tutor',
                    description:
                      'Browse our verified tutors, filter by subject, price, and ratings to find the perfect match.',
                  },
                  {
                    step: '2',
                    title: 'Book a Session',
                    description:
                      'Select an available time slot that works for you and book your personalized learning session.',
                  },
                  {
                    step: '3',
                    title: 'Start Learning',
                    description:
                      'Connect with your tutor and begin your journey to mastering new skills.',
                  },
                ].map((item, index) => (
                  <div key={index} className='text-center'>
                    <div className='inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4'>
                      {item.step}
                    </div>
                    <h3 className='text-xl font-semibold mb-2'>{item.title}</h3>
                    <p className='text-muted-foreground'>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className='py-16 lg:py-24 bg-primary text-primary-foreground'>
            <div className='container mx-auto px-4 text-center'>
              <h2 className='text-3xl md:text-4xl font-bold mb-4'>Ready to Start Learning?</h2>
              <p className='text-lg opacity-90 mb-8 max-w-2xl mx-auto'>
                Join thousands of students who are already achieving their goals with SkillBridge.
              </p>
              <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                <Link href='/register'>
                  <Button size='lg' variant='secondary'>
                    Get Started Free
                  </Button>
                </Link>
                <Link href='/register?role=tutor'>
                  <Button
                    size='lg'
                    variant='outline'
                    className='border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10'
                  >
                    Become a Tutor
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
