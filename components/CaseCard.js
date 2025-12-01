// file: components/CaseCard.js

export default function CaseCard({ title, subtitle, result, tags, bullets }) {
  return (
    <div className="group p-10 lg:p-12 glass rounded-3xl hover:glow-gold transition-all duration-500">
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-3xl font-bold mb-3 tracking-tight text-white">{title}</h3>
            <p className="text-base text-gold/90 font-medium mb-4">{result}</p>
            <p className="text-sm text-lightgray/60">{subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-gold/20 text-gold rounded-lg text-xs font-semibold uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-2 space-y-5">
          {bullets.map((bullet, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
              </div>
              <div>
                <h4 className="font-semibold mb-1.5 text-white">{bullet.label}</h4>
                <p className="text-sm text-lightgray/60 leading-relaxed">{bullet.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
