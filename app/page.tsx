import ImageSlider from '@/components/ImageSlider';
import Link from 'next/link';
import Image from 'next/image';

const highlights = [
  'Regular evaluations of all programs by a dedicated academic board',
  'Integrated IT support for effective online and offline learning',
  'A dedicated Research Committee to promote research culture',
  'World-renowned faculty for each program',
  'Toastmasters club activities to strengthen communication and leadership',
  'Professional Skills Development Programs from freshman to senior levels',
  'Teaching effectiveness committee to improve learning & teaching',
  'Community services committee for opportunities to serve',
];

const features = [
  {
    title: 'Expert Faculty',
    description: 'Learn from world-renowned instructors with real industry experience.',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  },
  {
    title: 'Certified Programs',
    description: 'Globally recognized certifications that advance your career.',
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  },
  {
    title: 'Flexible Learning',
    description: 'Online and offline formats designed around your schedule.',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Study Abroad',
    description: 'Global pathways and partnerships with international institutions.',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
];

const stats = [
  { value: '3000+', label: 'Enrolled Students', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  { value: '2800+', label: 'Passed Graduates', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
  { value: '70+', label: 'Courses Offered', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
  { value: '9+', label: 'Academic Partners', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
];

const testimonials = [
  {
    quote: 'The AI Consultancy program transformed how our team approaches data. The instructors brought real industry cases into every session.',
    name: 'Sarah Al-Mansouri',
    role: 'Operations Manager',
  },
  {
    quote: 'EduCore\'s German Language program took me from beginner to business-fluent in under a year. The immersion approach really works.',
    name: 'Daniel Weber',
    role: 'Graduate, German Language',
  },
  {
    quote: 'Professional, organized, and genuinely invested in student success. The study abroad guidance was exceptional from start to finish.',
    name: 'Priya Nair',
    role: 'Study Abroad Student',
  },
];

export default function Home() {
  return (
    <div>
      <ImageSlider />

      {/* Why EduCore - Feature grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#4F46E5] font-semibold uppercase tracking-widest text-sm">Why EduCore</span>
            <h2 className="text-4xl font-bold mt-3 text-[#1E1B4B]">
              Education Built for Your Future
            </h2>
            <p className="text-slate-500 mt-4 text-lg">
              Practical, real-world education and entrepreneurial development — drawing learners from all over the world.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#F8FAFF] border border-[#E0E7FF] rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#4F46E5] flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#1E1B4B] mb-2">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome / About split */}
      <section className="py-20 bg-[#EEF2FF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/welcome-image.jpg"
                alt="EduCore Institute campus life"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-[#4F46E5] font-semibold uppercase tracking-widest text-sm">Welcome to EduCore Institute</span>
              <h2 className="text-4xl font-bold mt-3 mb-6 text-[#1E1B4B]">
                An Intellectual Destination for Ambitious Learners
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                From academic discoveries to artistic creations, from scientific breakthroughs
                to entrepreneurial ventures — our students define our success in every way.
              </p>
              <ul className="space-y-3.5">
                {highlights.slice(0, 5).map((h) => (
                  <li key={h} className="flex items-start">
                    <span className="w-6 h-6 rounded-full bg-[#4F46E5]/10 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-[#4F46E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-slate-600">{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-flex items-center mt-8 text-[#4F46E5] font-semibold hover:gap-3 gap-2 transition-all"
              >
                Discover Our Story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#4F46E5] font-semibold uppercase tracking-widest text-sm">Our Courses</span>
            <h2 className="text-4xl font-bold mt-3 text-[#1E1B4B]">
              Programs That Move Careers Forward
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <CourseCard
              title="Finance & Management"
              description="Master strategic leadership and financial analytical tools for modern corporate environments."
              link="/courses/finance-management"
              category="Professional"
              image="/course-finance.jpg"
            />
            <CourseCard
              title="Health & Safety Training"
              description="Comprehensive certification for workplace safety standards and risk assessment management."
              link="/courses/health-safety"
              category="Compliance"
              image="/course-health.jpg"
            />
            <CourseCard
              title="AI Consultancy"
              description="Leverage machine learning and artificial intelligence to transform business operations and insights."
              link="/courses/ai-consultancy"
              category="Technology"
              image="/course-ai.jpg"
            />
            <CourseCard
              title="Cloud Consultancy"
              description="Architecting scalable and secure cloud infrastructure for modern enterprise agility."
              link="/courses/cloud-consultancy"
              category="Enterprise"
              image="/course-cloud.jpg"
            />
            <CourseCard
              title="German Language"
              description="Accelerated language immersion program focusing on business proficiency and cultural fluency."
              link="/courses/german-language"
              category="Linguistics"
              image="/course-german.jpg"
            />
            <CourseCard
              title="Multimedia"
              description="Advanced digital design, video production, and interactive storytelling for the modern web."
              link="/courses/multimedia"
              category="Creative"
              image="/course-multimedia.jpg"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-br from-[#3730A3] via-[#4F46E5] to-[#6366F1] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-4xl font-bold">Our Journey in Numbers</h2>
            <p className="text-indigo-100 mt-4 text-lg">
              A testament to our unwavering commitment to educational excellence and student success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-7 text-center hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
                  </svg>
                </div>
                <div className="text-5xl font-bold mb-2">{s.value}</div>
                <div className="text-sm font-semibold text-indigo-100 uppercase tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#4F46E5] font-semibold uppercase tracking-widest text-sm">Testimonials</span>
            <h2 className="text-4xl font-bold mt-3 text-[#1E1B4B]">
              What Our Students Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="bg-white border border-[#E0E7FF] rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <svg className="w-8 h-8 text-[#4F46E5]/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <blockquote className="text-slate-600 leading-relaxed mb-6">{t.quote}</blockquote>
                <figcaption>
                  <div className="font-semibold text-[#1E1B4B]">{t.name}</div>
                  <div className="text-sm text-slate-400">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1E1B4B] text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <h2 className="text-4xl font-bold mb-5">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-indigo-200 mb-10">
            Join thousands of students who have transformed their careers with us
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#EA580C] text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-[#C2410C] transition-colors shadow-lg shadow-orange-950/40"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}

function CourseCard({ title, description, link, category, image }: { title: string; description: string; link: string; category: string; image: string }) {
  return (
    <div className="bg-white border border-[#E0E7FF] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 group">
      <div className="h-52 overflow-hidden relative">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-[#4F46E5] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
          {category}
        </span>
      </div>
      <div className="p-7">
        <h3 className="text-xl font-semibold text-[#1E1B4B] mb-2.5">{title}</h3>
        <p className="text-slate-500 leading-relaxed mb-6 line-clamp-2">{description}</p>
        <Link
          href={link}
          className="inline-flex items-center text-[#4F46E5] font-semibold gap-2 hover:gap-3 transition-all"
        >
          Learn More
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
