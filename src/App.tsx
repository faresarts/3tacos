import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  Star, 
  Timer, 
  ArrowLeft, 
  ArrowRight, 
  Gamepad2, 
  Gift, 
  User, 
  Bolt, 
  Shield, 
  Utensils, 
  CheckCircle2, 
  HelpCircle, 
  Copy, 
  Store,
  Settings,
  LogOut,
  ChevronRight,
  Flame,
  PartyPopper,
  Ticket
} from 'lucide-react';
import { cn } from './lib/utils';
import { Screen, Reward, HistoryItem } from './types';

// --- Components ---

const BottomNav = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: Screen) => void }) => {
  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-8 pb-8 pt-4 bg-white/90 backdrop-blur-2xl rounded-t-[2.5rem] shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
      <button 
        onClick={() => onTabChange('game')}
        className={cn(
          "flex flex-col items-center justify-center p-3 transition-all duration-300",
          activeTab === 'game' 
            ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white rounded-full shadow-lg shadow-orange-500/30 scale-110" 
            : "text-stone-400 hover:text-orange-500"
        )}
      >
        <Gamepad2 size={24} fill={activeTab === 'game' ? "currentColor" : "none"} />
        <span className="text-[10px] font-bold uppercase tracking-widest mt-1 font-headline">Play</span>
      </button>
      
      <button 
        onClick={() => onTabChange('rewards')}
        className={cn(
          "flex flex-col items-center justify-center p-3 transition-all duration-300",
          activeTab === 'rewards' 
            ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white rounded-full shadow-lg shadow-orange-500/30 scale-110" 
            : "text-stone-400 hover:text-orange-500"
        )}
      >
        <Gift size={24} fill={activeTab === 'rewards' ? "currentColor" : "none"} />
        <span className="text-[10px] font-bold uppercase tracking-widest mt-1 font-headline">Rewards</span>
      </button>
      
      <button 
        onClick={() => onTabChange('profile')}
        className={cn(
          "flex flex-col items-center justify-center p-3 transition-all duration-300",
          activeTab === 'profile' 
            ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white rounded-full shadow-lg shadow-orange-500/30 scale-110" 
            : "text-stone-400 hover:text-orange-500"
        )}
      >
        <User size={24} fill={activeTab === 'profile' ? "currentColor" : "none"} />
        <span className="text-[10px] font-bold uppercase tracking-widest mt-1 font-headline">Profile</span>
      </button>
    </nav>
  );
};

const Header = ({ onMenuClick, showProfile = true }: { onMenuClick?: () => void, showProfile?: boolean }) => {
  return (
    <header className="fixed top-0 w-full flex justify-between items-center px-6 py-4 bg-orange-50/80 backdrop-blur-xl z-50 shadow-sm shadow-orange-900/5">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="p-2 text-orange-700 hover:bg-orange-100 transition-colors rounded-full active:scale-95 duration-200 ease-out">
          <Menu size={24} />
        </button>
        <h1 className="text-2xl font-black italic tracking-tighter text-orange-700 font-headline">3TACO</h1>
      </div>
      {showProfile && (
        <div className="flex items-center gap-4">
           <div className="hidden sm:flex bg-surface-container-highest px-4 py-2 rounded-full items-center gap-2 border-b-2 border-primary/20">
            <Star size={16} className="text-primary" fill="currentColor" />
            <span className="font-headline font-bold text-on-surface text-sm">1,450</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            <img 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/khalid/200" 
              alt="Profile" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </header>
  );
};

// --- Screens ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0 sadu-pattern bg-primary pointer-events-none"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-container/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-tertiary-container/15 rounded-full blur-[100px]"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center space-y-12">
        <div className="relative group">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-16 -right-12 w-32 h-32 transform rotate-12 opacity-90"
          >
            <img 
              alt="Gourmet Taco" 
              className="w-full h-full object-cover rounded-xl shadow-2xl border-4 border-surface" 
              src="https://picsum.photos/seed/taco/300"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="flex flex-col items-center">
            <motion.h1 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="text-7xl md:text-9xl font-headline font-black italic tracking-tighter text-primary flex items-baseline"
            >
              3TACO
              <span className="block w-4 h-4 bg-tertiary rounded-full ml-2"></span>
            </motion.h1>
            <motion.div 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-4 px-6 py-2 bg-secondary-container/30 rounded-full backdrop-blur-md"
            >
              <p className="text-sm font-label font-bold uppercase tracking-[0.3em] text-secondary">
                Saudi • Mexican • Fusion
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-xs space-y-6">
          <p className="text-on-surface-variant font-medium text-lg leading-relaxed">
            Crafting a unique journey where the dunes meet the cantina.
          </p>
          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex gap-1 px-1 py-0.5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.5 }}
              className="h-full bg-tertiary flex-1 rounded-sm"
            ></motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-0 w-full px-12 flex justify-between items-end">
        <div className="flex flex-col space-y-1">
          <span className="text-[10px] font-label font-extrabold uppercase tracking-widest text-outline">Riyadh Edition</span>
          <span className="text-xs font-body font-semibold text-on-surface">Premium Dining Experience</span>
        </div>
        <div className="flex items-center gap-4 text-primary">
          <span className="text-sm font-label font-bold uppercase tracking-widest">Preparing your table</span>
          <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center">
            <Utensils size={20} className="text-primary" />
          </div>
        </div>
      </div>
    </motion.main>
  );
};

const OnboardingScreen = ({ onStart }: { onStart: () => void }) => {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen flex flex-col items-center justify-center p-6 sm:p-12 overflow-hidden bg-background"
    >
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-container/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-secondary-container/20 rounded-full blur-3xl"></div>
      
      <div className="relative w-full max-w-lg z-10">
        <div className="relative mb-12 aspect-[4/5] sm:aspect-square">
          <div className="absolute inset-0 bg-surface-container-high rounded-xl rotate-3 scale-105 opacity-50 shadow-sm"></div>
          <div className="absolute inset-0 bg-surface-container-lowest rounded-xl -rotate-2 shadow-xl shadow-on-surface/5 overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/taco-hero/800" 
              alt="Hero" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-8 left-8 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg">
              <Utensils className="text-primary" size={24} />
            </div>
            <div className="absolute bottom-12 right-12 p-4 bg-tertiary-container rounded-full shadow-xl shadow-tertiary/20">
              <Star className="text-on-tertiary-container" size={32} fill="currentColor" />
            </div>
          </div>
        </div>

        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="font-headline font-extrabold text-5xl sm:text-6xl text-on-surface tracking-tighter leading-none">
              Catch the <span className="text-primary italic">Flavor.</span>
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-[280px] mx-auto sm:max-w-md">
              Catch falling ingredients to build the perfect taco. Earn points for free rewards.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-surface-container-low p-5 rounded-lg space-y-2 border-none">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Utensils size={20} className="text-primary" />
              </div>
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface">Build</h3>
              <p className="text-xs text-on-surface-variant">Master the art of the perfect taco shell stacking.</p>
            </div>
            <div className="bg-secondary-container/30 p-5 rounded-lg space-y-2 border-none">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                <Ticket size={20} className="text-secondary" />
              </div>
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface">Redeem</h3>
              <p className="text-xs text-on-surface-variant">Turn your high scores into real-world treats.</p>
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={onStart}
              className="w-full py-5 px-8 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-extrabold text-xl shadow-2xl shadow-primary/30 transform active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
            >
              Get Started
              <ArrowRight size={24} />
            </button>
            <p className="mt-6 text-xs font-medium text-outline uppercase tracking-widest">
              Ready to play in Riyadh
            </p>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

const GameScreen = ({ onWin }: { onWin: () => void }) => {
  const [score, setScore] = useState(1450);
  const [timeLeft, setTimeLeft] = useState(42);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onWin();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onWin]);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative h-screen w-full sadu-dots flex flex-col pt-24 pb-32 bg-background"
    >
      <Header />
      
      <div className="px-6 flex flex-col gap-4">
        <div className="flex justify-between items-end mb-1">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Level 04</span>
            <h2 className="font-headline font-extrabold text-2xl text-on-surface">Spicy Rush</h2>
          </div>
          <div className="flex items-center gap-2 text-on-surface font-bold">
            <Timer size={20} className="text-error" />
            <span className="font-headline">0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
          </div>
        </div>
        
        <div className="h-4 w-full bg-surface-container-highest rounded-full flex gap-1 p-1">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "h-full flex-1 rounded-sm transition-colors duration-500",
                i < 4 ? "bg-tertiary" : i < 6 ? "bg-tertiary-container" : "bg-tertiary-container/30"
              )}
            />
          ))}
        </div>
      </div>

      <div className="flex-grow relative overflow-hidden mt-8">
        {/* Falling Items */}
        <motion.div 
          animate={{ y: [0, 800], rotate: [0, -12] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[15%] left-[20%] w-24 h-24 bg-surface-container-low rounded-xl shadow-lg flex items-center justify-center border-2 border-primary/5"
        >
          <img className="w-16 h-16 object-contain" src="https://picsum.photos/seed/shell/100" alt="Shell" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div 
          animate={{ y: [-100, 800], rotate: [0, 6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear', delay: 1 }}
          className="absolute top-[40%] left-[65%] w-20 h-20 bg-surface-container-low rounded-xl shadow-lg flex items-center justify-center border-2 border-primary/5"
        >
          <img className="w-14 h-14 object-cover rounded-lg" src="https://picsum.photos/seed/beef/100" alt="Beef" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div 
          animate={{ y: [-200, 800], rotate: [0, -45] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', delay: 0.5 }}
          className="absolute top-[60%] left-[35%] w-16 h-16 bg-surface-container-low rounded-xl shadow-lg flex items-center justify-center border-2 border-primary/5"
        >
          <img className="w-10 h-10 object-cover rounded-full" src="https://picsum.photos/seed/salsa/100" alt="Salsa" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [12, 15, 12] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-[30%] right-10 bg-gradient-to-br from-primary to-primary-container text-white px-4 py-2 rounded-full font-headline font-black text-xl shadow-xl z-20"
        >
          x5 COMBO!
        </motion.div>
      </div>

      <div className="px-8 pb-12 flex justify-center">
        <div className="relative group">
          <div className="w-48 h-24 bg-surface-container-highest rounded-t-[5rem] shadow-2xl flex items-center justify-center border-t-4 border-primary relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-orange-200/20 to-transparent"></div>
            <img className="w-40 h-20 object-contain z-10" src="https://picsum.photos/seed/taco-plate/200" alt="Taco" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-12 w-full justify-between px-2">
            <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-md active:scale-90 transition-all text-on-surface">
              <ArrowLeft size={20} />
            </button>
            <button className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-md active:scale-90 transition-all text-on-surface">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="fixed left-6 bottom-40 flex flex-col gap-3">
        <div className="w-14 h-14 bg-secondary-container text-on-secondary-container rounded-2xl flex flex-col items-center justify-center shadow-lg border border-white/20">
          <Bolt size={20} fill="currentColor" />
          <span className="text-[10px] font-bold">BOOST</span>
        </div>
        <div className="w-14 h-14 bg-tertiary-container text-on-tertiary-container rounded-2xl flex flex-col items-center justify-center shadow-lg border border-white/20 opacity-50">
          <Shield size={20} />
          <span className="text-[10px] font-bold">SHIELD</span>
        </div>
      </div>

      <BottomNav activeTab="game" onTabChange={() => {}} />
    </motion.main>
  );
};

const SuccessScreen = ({ onPlayAgain, onViewRewards }: { onPlayAgain: () => void, onViewRewards: () => void }) => {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background font-body text-on-surface min-h-screen flex flex-col overflow-x-hidden"
    >
      <Header />
      <div className="flex-grow flex flex-col items-center justify-center px-6 pt-24 pb-32 max-w-2xl mx-auto w-full">
        <div className="relative w-full text-center mb-8">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-2">
            <Star size={32} className="text-tertiary-fixed" fill="currentColor" />
            <Star size={48} className="text-tertiary-fixed -translate-y-4" fill="currentColor" />
            <Star size={32} className="text-tertiary-fixed" fill="currentColor" />
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight text-primary mb-2 mt-4">Great Job, Habibi!</h1>
          <p className="text-on-surface-variant font-medium text-lg">You've mastered the spice today.</p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center justify-center border-b-4 border-primary/10">
            <Utensils size={32} className="text-primary mb-2" />
            <span className="text-on-surface-variant text-sm font-bold uppercase tracking-widest font-headline">Tacos Built</span>
            <span className="text-4xl font-black text-on-surface font-headline">12</span>
          </div>
          <div className="bg-surface-container-low p-6 rounded-lg flex flex-col items-center justify-center border-b-4 border-secondary/10">
            <Bolt size={32} className="text-secondary mb-2" fill="currentColor" />
            <span className="text-on-surface-variant text-sm font-bold uppercase tracking-widest font-headline">Points Earned</span>
            <span className="text-4xl font-black text-secondary font-headline">+250</span>
          </div>
        </div>

        <div className="w-full bg-surface-container-high rounded-xl p-8 mb-10 relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative w-48 h-48 flex items-center justify-center mb-4">
              <svg className="w-full h-full -rotate-90">
                <circle className="text-surface-variant" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
                <circle className="text-tertiary" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset="138.23" strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Total Loyalty</span>
                <span className="text-4xl font-black text-on-surface font-headline">2,450</span>
                <span className="text-xs font-semibold text-tertiary">PTS</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm">
              <Gift size={16} className="text-tertiary" fill="currentColor" />
              <span className="text-sm font-bold text-on-surface">50 points until next taco!</span>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          <button 
            onClick={onPlayAgain}
            className="w-full py-5 rounded-full bg-gradient-to-br from-primary to-primary-container text-white font-headline font-bold text-lg shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            Play Again
          </button>
          <button 
            onClick={onViewRewards}
            className="w-full py-5 rounded-full bg-secondary-container text-on-secondary-container font-headline font-bold text-lg hover:bg-opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            View Rewards
          </button>
        </div>
      </div>
      <BottomNav activeTab="profile" onTabChange={() => {}} />
    </motion.main>
  );
};

const RewardsScreen = ({ onRedeem }: { onRedeem: (reward: Reward) => void }) => {
  const rewards: Reward[] = [
    { id: '1', title: 'Free Drink', description: 'Choose from any of our signature Agua Frescas or fountain sodas.', points: 500, image: 'https://picsum.photos/seed/drink/400' },
    { id: '2', title: '15% Off Total Order', description: 'Apply this discount to your entire cart on your next visit.', points: 800, image: 'https://picsum.photos/seed/discount/400', color: 'bg-secondary-container/30' },
    { id: '3', title: 'Free Taco Box', description: 'Our legendary family box. Includes 12 artisan tacos, 3 salsas, and a large side of chips.', points: 2500, image: 'https://picsum.photos/seed/tacobox/800' },
    { id: '4', title: 'Exclusive T-Shirt', description: 'Limited edition 3TACO "Spice & Sand" collection. 100% organic cotton.', points: 5000, image: 'https://picsum.photos/seed/tshirt/400' },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background font-body text-on-surface antialiased min-h-screen pb-32 pt-24 px-6 max-w-5xl mx-auto"
    >
      <Header />
      <section className="relative mb-12 overflow-hidden bg-primary rounded-xl p-8 text-on-primary shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-on-primary/70">Loyalty Balance</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-6xl font-headline font-extrabold tracking-tighter">2,450</span>
              <span className="text-xl font-bold opacity-80">POINTS</span>
            </div>
          </div>
          <div className="h-16 w-full md:w-64 bg-on-primary/10 rounded-full p-2 flex items-center">
            <div className="h-full w-3/4 bg-tertiary-container rounded-full flex items-center justify-end px-4 shadow-inner">
              <Star size={14} className="text-on-tertiary-container" fill="currentColor" />
            </div>
          </div>
        </div>
        <p className="mt-6 text-sm font-medium text-on-primary/80 max-w-md">You're only 50 points away from a <span className="text-tertiary-container font-bold">Free Taco Box!</span> Keep the spice flowing.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {rewards.map(reward => (
          <div key={reward.id} className={cn("group bg-surface-container-low rounded-lg overflow-hidden transition-all hover:translate-y-[-4px]", reward.id === '3' && "md:col-span-2 flex flex-col md:flex-row")}>
            <div className={cn("relative h-48 overflow-hidden", reward.id === '3' ? "md:w-1/2 md:h-auto" : "w-full", reward.color)}>
              {reward.id === '2' ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <span className="block text-7xl font-headline font-black text-secondary leading-none">15%</span>
                    <span className="block font-label font-bold uppercase tracking-widest text-on-secondary-container mt-2">Discount</span>
                  </div>
                </div>
              ) : (
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={reward.image} alt={reward.title} referrerPolicy="no-referrer" />
              )}
              <div className="absolute top-4 right-4 bg-on-surface/90 backdrop-blur-md text-surface px-4 py-2 rounded-full font-label text-sm font-bold shadow-lg">
                {reward.points} PTS
              </div>
            </div>
            <div className={cn("p-6 flex flex-col justify-center", reward.id === '3' && "md:w-1/2")}>
              <h3 className="text-2xl font-headline font-bold mb-2">{reward.title}</h3>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">{reward.description}</p>
              <button 
                disabled={reward.points > 2450}
                onClick={() => onRedeem(reward)}
                className={cn(
                  "w-full py-4 rounded-full font-bold shadow-lg active:scale-95 transition-all",
                  reward.points > 2450 
                    ? "bg-outline-variant/20 text-on-surface-variant border border-outline-variant/30 cursor-not-allowed opacity-60" 
                    : reward.id === '2' ? "bg-secondary text-on-secondary" : "bg-gradient-to-br from-primary to-primary-container text-on-primary"
                )}
              >
                {reward.points > 2450 ? 'Insufficient Points' : 'Redeem'}
              </button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav activeTab="rewards" onTabChange={() => {}} />
    </motion.main>
  );
};

const RedeemScreen = ({ reward, onBack }: { reward: Reward, onBack: () => void }) => {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background text-on-surface font-body antialiased min-h-screen flex flex-col"
    >
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-6 bg-orange-50/80 backdrop-blur-xl">
        <button onClick={onBack} className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors">
          <ArrowLeft className="text-primary" />
        </button>
        <h1 className="text-xl font-headline font-black italic tracking-tighter text-orange-700">3TACO</h1>
        <div className="w-12 h-12 flex items-center justify-center">
          <HelpCircle className="text-stone-400" />
        </div>
      </header>

      <main className="flex-grow pt-28 pb-12 px-6 max-w-lg mx-auto w-full">
        <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-[0_24px_48px_-12px_rgba(171,45,0,0.12)]">
          <div className="relative p-8 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
              <Utensils className="text-white" size={48} />
            </div>
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-2 tracking-tight">{reward.title}</h2>
            <p className="text-on-surface-variant font-medium mb-8">Redeemable at any 3TACO outlet</p>
            
            <div className="w-full aspect-square max-w-[240px] bg-white p-4 rounded-lg shadow-inner border-4 border-surface-container-high relative flex flex-col items-center justify-center mb-8">
              <img className="w-full h-full opacity-90" src="https://picsum.photos/seed/qr/300" alt="QR" referrerPolicy="no-referrer" />
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-tertiary rounded-tl-sm"></div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-tertiary rounded-br-sm"></div>
            </div>

            <div className="w-full bg-surface-container-low rounded-lg p-5 mb-8 border-2 border-dashed border-outline-variant/30">
              <p className="text-xs uppercase tracking-[0.2em] font-headline font-bold text-stone-500 mb-2">Manual Code</p>
              <div className="flex items-center justify-center gap-4">
                <span className="text-4xl font-headline font-black tracking-widest text-primary">TACO15</span>
                <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                  <Copy size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 py-4 px-6 bg-secondary-container/30 rounded-full mb-4">
              <Store className="text-secondary" />
              <p className="text-secondary font-semibold text-sm">Show this at the counter to redeem</p>
            </div>
          </div>

          <div className="bg-surface-container p-8 pt-10">
            <h3 className="font-headline font-bold text-stone-700 text-sm uppercase tracking-wider mb-4">Terms & Conditions</h3>
            <ul className="text-left text-xs text-on-surface-variant space-y-3 font-medium leading-relaxed">
              <li className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                Valid for one (1) regular sized soft drink per person.
              </li>
              <li className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                Expires in 24 hours once activated.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <button 
            onClick={onBack}
            className="w-full h-16 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-headline font-bold text-lg shadow-xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-95 transition-transform"
          >
            <span>I've Redeemed This</span>
            <CheckCircle2 size={24} />
          </button>
          <button onClick={onBack} className="w-full h-14 rounded-full text-stone-500 font-headline font-bold text-sm uppercase tracking-widest hover:bg-stone-100 transition-colors">
            Cancel & Go Back
          </button>
        </div>
      </main>
    </motion.main>
  );
};

const ProfileScreen = () => {
  const history: HistoryItem[] = [
    { id: '1', title: 'Golden Al-Taco Platter', location: 'Riyadh Park Branch', points: -5000, date: '2 OCT 2023', type: 'reward' },
    { id: '2', title: 'Express Pass: Queue Jump', location: 'KAFD Location', points: -1200, date: '15 SEP 2023', type: 'reward' },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background font-body text-on-background min-h-screen pb-32"
    >
      <Header />
      <div className="pt-24 px-6 max-w-2xl mx-auto space-y-8">
        <section className="relative bg-surface-container-lowest rounded-xl p-8 overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-bl-full -mr-16 -mt-16"></div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-primary p-1 bg-white">
                <img className="w-full h-full rounded-full object-cover" src="https://picsum.photos/seed/khalid-avatar/300" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-xs font-bold font-headline shadow-md border-2 border-white uppercase tracking-wider">
                Rank: King
              </div>
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Khalid Al-Hassan</h2>
              <p className="text-primary font-semibold flex items-center justify-center gap-1">
                <Star size={14} fill="currentColor" />
                Taco King Elite
              </p>
            </div>
          </div>
          <div className="h-1 bg-primary/10 my-8 rounded-full"></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low p-6 rounded-lg text-center border-b-4 border-primary">
              <span className="text-stone-500 text-xs font-bold uppercase tracking-widest font-label block mb-1">Total Tacos Built</span>
              <span className="text-4xl font-black font-headline text-on-surface">1,284</span>
            </div>
            <div className="bg-surface-container-low p-6 rounded-lg text-center border-b-4 border-secondary">
              <span className="text-stone-500 text-xs font-bold uppercase tracking-widest font-label block mb-1">Points Redeemed</span>
              <span className="text-4xl font-black font-headline text-on-surface">45.2k</span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-headline text-on-surface">Reward History</h3>
            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {history.map(item => (
              <div key={item.id} className="bg-surface-container-high p-4 rounded-lg flex items-center gap-4 group hover:bg-white transition-all border border-transparent hover:border-primary-container/20">
                <div className={cn("w-14 h-14 rounded-full flex items-center justify-center", item.id === '1' ? "bg-secondary-container text-secondary" : "bg-tertiary-container text-tertiary")}>
                  <Gift size={24} />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-on-surface">{item.title}</h4>
                  <p className="text-stone-500 text-sm">{item.location}</p>
                </div>
                <div className="text-right">
                  <span className={cn("block font-black", item.id === '1' ? "text-secondary" : "text-tertiary")}>{item.points} pts</span>
                  <span className="text-[10px] text-stone-400 font-bold uppercase">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 pt-4">
          <button className="flex items-center justify-between w-full p-5 bg-surface-container-low rounded-lg font-bold text-on-surface hover:bg-surface-container-high transition-colors">
            <div className="flex items-center gap-3">
              <User size={20} className="text-primary" />
              Account Preferences
            </div>
            <ChevronRight size={20} className="text-stone-400" />
          </button>
          <button className="flex items-center justify-between w-full p-5 bg-surface-container-low rounded-lg font-bold text-on-surface hover:bg-surface-container-high transition-colors">
            <div className="flex items-center gap-3">
              <Bolt size={20} className="text-primary" />
              Notification Settings
            </div>
            <ChevronRight size={20} className="text-stone-400" />
          </button>
          <button className="flex items-center justify-center w-full mt-4 p-4 rounded-full border-2 border-error/20 text-error font-extrabold tracking-wide uppercase text-sm hover:bg-error/5 transition-colors">
            <LogOut size={20} className="mr-2" />
            Logout from 3TACO
          </button>
        </section>
      </div>
      <BottomNav activeTab="profile" onTabChange={() => {}} />
    </motion.main>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);

  const handleTabChange = (tab: Screen) => {
    setScreen(tab);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {screen === 'splash' && (
          <SplashScreen key="splash" onComplete={() => setScreen('onboarding')} />
        )}
        {screen === 'onboarding' && (
          <OnboardingScreen key="onboarding" onStart={() => setScreen('game')} />
        )}
        {screen === 'game' && (
          <GameScreen key="game" onWin={() => setScreen('success')} />
        )}
        {screen === 'success' && (
          <SuccessScreen 
            key="success" 
            onPlayAgain={() => setScreen('game')} 
            onViewRewards={() => setScreen('rewards')} 
          />
        )}
        {screen === 'rewards' && (
          <RewardsScreen 
            key="rewards" 
            onRedeem={(reward) => {
              setSelectedReward(reward);
              setScreen('redeem');
            }} 
          />
        )}
        {screen === 'redeem' && selectedReward && (
          <RedeemScreen 
            key="redeem" 
            reward={selectedReward} 
            onBack={() => setScreen('rewards')} 
          />
        )}
        {screen === 'profile' && (
          <ProfileScreen key="profile" />
        )}
      </AnimatePresence>
    </div>
  );
}
