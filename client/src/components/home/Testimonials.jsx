import Title from "./Title";
import { MessageSquareQuote } from "lucide-react";

const Testimonials = () => {
  const cardsData = [
    {
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      name: "Michael Chen",
      role: "Software Engineer at Google",
      text: "The AI suggestions completely transformed how I framed my experience. I got callbacks from 4 FAANG companies in a week.",
    },
    {
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      name: "Sarah Jenkins",
      role: "Product Manager",
      text: "I loved the premium templates. Clean, professional, and stood out beautifully on my interviewer's desk.",
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      name: "Emma Watson",
      role: "Marketing Director",
      text: "This tool saved me hours. The ATS optimization ensures my resume doesn't get lost in the void. Worth every penny.",
    },
    {
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      name: "David Smith",
      role: "Financial Analyst",
      text: "Sleek, fast, and incredibly intuitive. The AI text generation is like having a professional copywriter by your side.",
    },
  ];

  const CreateCard = ({ card }) => (
    <div className="w-[85vw] sm:w-[350px] shrink-0 p-6 sm:p-8 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/40 mx-2 sm:mx-4 flex flex-col justify-between">
      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className="size-5 fill-amber-400 text-amber-400" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <p className="text-slate-700 text-base leading-relaxed mb-8">"{card.text}"</p>
      <div className="flex items-center gap-4 mt-auto">
        <img className="size-12 rounded-full object-cover ring-2 ring-indigo-50" src={card.image} alt={card.name} />
        <div>
          <h4 className="font-bold text-slate-900">{card.name}</h4>
          <p className="text-sm text-slate-500 font-medium">{card.role}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div id="testimonials" className="py-24 bg-slate-50 overflow-hidden scroll-mt-12">
      <style>
        {`
          @keyframes marqueeLeft {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
          }
          .animate-marquee {
              animation: marqueeLeft 30s linear infinite;
          }
          .animate-marquee:hover {
              animation-play-state: paused;
          }
        `}
      </style>
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 text-violet-700 text-sm font-semibold mb-6">
          <MessageSquareQuote size={16} />
          <span>Success Stories</span>
        </div>
        <Title
          title="Loved by Top Performers"
          description="Join thousands of professionals who have revolutionized their career trajectory with our intelligent resume builder."
        />
      </div>

      <div className="relative w-full pb-10">
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex w-[200%] animate-marquee px-4">
          {[...cardsData, ...cardsData].map((card, idx) => (
            <CreateCard key={idx} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

