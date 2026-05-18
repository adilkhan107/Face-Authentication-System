import { Shield, Zap, Eye, Lock } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Secure Authentication',
    description: 'Advanced face recognition algorithms ensure only authorized users gain access.',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable',
    description: 'Authentication takes less than a second with high accuracy face matching.',
  },
  {
    icon: Eye,
    title: 'Live Detection',
    description: 'Real-time face detection with camera feed overlay and visual feedback.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Face encodings are stored locally and never shared with third parties.',
  },
]

export default function About() {
  return (
    <div className="w-full max-w-3xl mx-auto animate-[fadeIn_0.4s_ease-out]">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-text-primary mb-3">About</h1>
        <p className="text-text-secondary max-w-xl mx-auto leading-relaxed">
          Face Auth System is a modern biometric authentication platform that uses facial recognition 
          technology to provide secure and seamless login experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {features.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="p-6 bg-bg-card rounded-xl border border-border hover:border-primary/30 
                       transition-all duration-300 group"
          >
            <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 
                            group-hover:bg-primary/20 transition-colors">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
            <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-bg-card rounded-xl border border-border text-center">
        <h3 className="text-lg font-semibold text-text-primary mb-2">Tech Stack</h3>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          {['Flask', 'React', 'OpenCV', 'face_recognition', 'Tailwind CSS'].map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 text-sm bg-bg-primary rounded-full border border-border text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
