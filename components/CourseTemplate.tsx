import Link from 'next/link';

interface CourseTemplateProps {
  title: string;
  description: string;
}

export default function CourseTemplate({ title, description }: CourseTemplateProps) {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#1E1B4B] to-[#4F46E5] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            {title}
          </h1>
          <p className="text-indigo-200 mt-4 max-w-2xl mx-auto text-lg">EduCore Institute — Professional Training Program</p>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-lg text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-[#1E1B4B]">Course Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Duration', 'Level', 'Format', 'Certification'].map((label) => (
                <div key={label} className="bg-[#F8FAFF] border border-[#E0E7FF] p-6 rounded-2xl">
                  <h3 className="text-lg font-semibold mb-1.5 text-[#4F46E5]">{label}</h3>
                  <p className="text-slate-600">[Add {label.toLowerCase()}]</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-[#1E1B4B]">What You&apos;ll Learn</h2>
            <ul className="space-y-3.5 text-slate-600">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-start">
                  <span className="w-6 h-6 rounded-full bg-[#4F46E5]/10 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-[#4F46E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  [Add learning outcome]
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-[#1E1B4B]">Course Curriculum</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="border-l-4 border-[#4F46E5] bg-[#F8FAFF] rounded-r-2xl pl-5 pr-6 py-4">
                  <h3 className="text-xl font-semibold text-[#1E1B4B]">Module {n}: [Module Name]</h3>
                  <p className="text-slate-600">[Add module description]</p>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-gradient-to-br from-[#3730A3] to-[#4F46E5] text-white p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Enroll?</h2>
            <p className="text-lg text-indigo-100 mb-8">Start your learning journey today</p>
            <Link
              href="/contact"
              className="inline-block bg-[#EA580C] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#C2410C] transition-colors shadow-lg"
            >
              Contact Us to Enroll
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
