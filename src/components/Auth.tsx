import { motion } from 'motion/react';
import { Shield, Sparkles, ArrowRight, Lock, User as UserIcon } from 'lucide-react';
import { signInWithGoogle, signInGuest } from '../lib/firebase';

export default function Auth() {
  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Authentication Error:", error);
    }
  };

  const handleGuestLogin = async () => {
    try {
      await signInGuest();
    } catch (error) {
      console.error("Guest Authentication Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF8] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-bg">
        <div className="mesh-gradient opacity-30" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card p-12 bg-white relative z-10 shadow-2xl shadow-blue-900/5"
      >
        <div className="flex flex-col items-center text-center gap-8">
          <div className="w-24 h-24 bg-white border border-blue-900/10 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-900/10 rotate-[-4deg] hover:rotate-0 transition-transform duration-500 overflow-hidden p-2">
             <img 
               src="https://lh3.googleusercontent.com/d/1aRuPE1caAF55hSyaB479McO6dpk80NJ9" 
               alt="DhanRakshak Logo" 
               className="w-full h-full object-contain"
               referrerPolicy="no-referrer"
             />
          </div>

          <div>
            <h1 className="text-4xl font-black text-blue-950 tracking-tighter uppercase italic">DhanRakshak</h1>
            <p className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-[0.4em] mt-2">Autonomous Guardian Protocol</p>
          </div>

          <div className="space-y-4 w-full">
            <div className="p-4 bg-slate-50 border border-blue-900/5 rounded-2xl flex items-center gap-4 text-left">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <div className="text-[10px] font-black text-blue-950 uppercase">Neural_Parity_Engine</div>
                <div className="text-[9px] text-slate-400 font-bold font-mono">Real-time subscription negotiation active.</div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-blue-900/5 rounded-2xl flex items-center gap-4 text-left">
              <div className="w-8 h-8 rounded-full bg-blue-900/10 flex items-center justify-center">
                <Lock className="w-4 h-4 text-blue-900" />
              </div>
              <div>
                <div className="text-[10px] font-black text-blue-950 uppercase">Zero_Trust_Architecture</div>
                <div className="text-[9px] text-slate-400 font-bold font-mono">Biometric-ready Google secondary auth.</div>
              </div>
            </div>
          </div>

          <div className="w-full pt-6">
            <button 
              onClick={handleLogin}
              className="w-full py-5 bg-blue-950 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] flex items-center justify-center gap-3 hover:bg-blue-900 transition-all shadow-xl shadow-blue-900/10 active:scale-[0.98]"
            >
              Initialize Handshake
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={handleGuestLogin}
              className="w-full mt-4 py-4 bg-white border border-blue-900/20 text-blue-950 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-lg shadow-blue-900/5 active:scale-[0.98]"
            >
              <UserIcon className="w-3.5 h-3.5" />
              Continue as Guest
            </button>
            <p className="text-[8px] font-mono text-slate-300 font-bold uppercase mt-6 tracking-widest">
              Secured by Neural Guardian Protocol v4.2
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
