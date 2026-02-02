import { useState } from 'react';
import { BookOpen, Trophy, Zap, Flame, Target, Lock, CheckCircle2, Circle, Sparkles, TrendingUp } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  duration: number;
  completed: boolean;
  xpReward: number;
}

interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
  completedLessons: number;
}

interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  modules: Module[];
  progress: number;
  icon: string;
  color: string;
  difficulty: string;
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  rarity: string;
}

const App = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'achievements'>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [userXP, setUserXP] = useState(2450);
  const [userLevel, setUserLevel] = useState(12);
  const streak = 7;
  const completedCourses = 3;

  const [courses, setCourses] = useState<Course[]>([
    {
      id: 1,
      title: 'Web Development Basics',
      description: 'Master HTML, CSS, and JavaScript fundamentals',
      category: 'Programming',
      progress: 75,
      icon: '🌐',
      color: 'from-blue-500 to-cyan-500',
      difficulty: 'Beginner',
      modules: [
        {
          id: 1,
          title: 'HTML Foundations',
          lessons: [
            { id: 1, title: 'Introduction to HTML', duration: 25, completed: true, xpReward: 100 },
            { id: 2, title: 'Semantic HTML', duration: 30, completed: true, xpReward: 150 },
            { id: 3, title: 'Forms and Inputs', duration: 35, completed: false, xpReward: 150 },
            { id: 4, title: 'Accessibility Basics', duration: 25, completed: false, xpReward: 100 },
          ],
          completedLessons: 2,
        },
      ],
    },
    {
      id: 2,
      title: 'React Mastery',
      description: 'Build dynamic UIs with React',
      category: 'Programming',
      progress: 45,
      icon: '⚛️',
      color: 'from-purple-500 to-pink-500',
      difficulty: 'Intermediate',
      modules: [
        {
          id: 3,
          title: 'React Fundamentals',
          lessons: [
            { id: 8, title: 'Components and JSX', duration: 35, completed: true, xpReward: 200 },
            { id: 9, title: 'State and Props', duration: 40, completed: false, xpReward: 200 },
            { id: 10, title: 'Hooks Deep Dive', duration: 50, completed: false, xpReward: 250 },
          ],
          completedLessons: 1,
        },
      ],
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description: 'Create beautiful user interfaces',
      category: 'Design',
      progress: 60,
      icon: '🎨',
      color: 'from-rose-500 to-orange-500',
      difficulty: 'Intermediate',
      modules: [
        {
          id: 4,
          title: 'Design Principles',
          lessons: [
            { id: 11, title: 'Color Theory', duration: 30, completed: true, xpReward: 150 },
            { id: 12, title: 'Typography', duration: 25, completed: true, xpReward: 150 },
            { id: 13, title: 'Layout Principles', duration: 40, completed: false, xpReward: 200 },
          ],
          completedLessons: 2,
        },
      ],
    },
    {
      id: 4,
      title: 'Machine Learning 101',
      description: 'Introduction to ML and AI',
      category: 'AI',
      progress: 20,
      icon: '🤖',
      color: 'from-green-500 to-emerald-500',
      difficulty: 'Advanced',
      modules: [
        {
          id: 5,
          title: 'ML Basics',
          lessons: [
            { id: 14, title: 'What is ML?', duration: 20, completed: true, xpReward: 100 },
            { id: 15, title: 'Supervised Learning', duration: 45, completed: false, xpReward: 250 },
            { id: 16, title: 'Unsupervised Learning', duration: 45, completed: false, xpReward: 250 },
          ],
          completedLessons: 1,
        },
      ],
    },
  ]);

  const [achievements] = useState<Achievement[]>([
    { id: 1, title: 'First Steps', description: 'Complete your first lesson', icon: '👣', unlocked: true, unlockedAt: '2024-01-15', rarity: 'Common' },
    { id: 2, title: 'On Fire!', description: 'Maintain a 7-day streak', icon: '🔥', unlocked: true, unlockedAt: '2024-01-20', rarity: 'Uncommon' },
    { id: 3, title: 'Knowledge Seeker', description: 'Complete 10 lessons', icon: '📚', unlocked: true, unlockedAt: '2024-01-25', rarity: 'Uncommon' },
    { id: 4, title: 'Speedster', description: 'Complete 5 lessons in one day', icon: '⚡', unlocked: false, rarity: 'Rare' },
    { id: 5, title: 'Master Learner', description: 'Reach level 20', icon: '👑', unlocked: false, rarity: 'Epic' },
    { id: 6, title: 'Course Conqueror', description: 'Complete 5 full courses', icon: '🏆', unlocked: false, rarity: 'Legendary' },
  ]);

  const handleCompleteLesson = (courseId: number, moduleId: number, lessonId: number) => {
    setCourses(courses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          modules: course.modules.map(module => {
            if (module.id === moduleId) {
              return {
                ...module,
                lessons: module.lessons.map(lesson => {
                  if (lesson.id === lessonId && !lesson.completed) {
                    setUserXP(userXP + lesson.xpReward);
                    if ((userXP + lesson.xpReward) % 1000 < lesson.xpReward) {
                      setUserLevel(userLevel + 1);
                    }
                    return { ...lesson, completed: true };
                  }
                  return lesson;
                }),
                completedLessons: module.lessons.filter(l => l.id === lessonId ? true : l.completed).length,
              };
            }
            return module;
          }),
        };
      }
      return course;
    }));
  };

  const totalLessons = courses.reduce((acc, course) => acc + course.modules.reduce((m, mod) => m + mod.lessons.length, 0), 0);
  const completedLessons = courses.reduce((acc, course) => acc + course.modules.reduce((m, mod) => m + mod.completedLessons, 0), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-6000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/40 border-b border-purple-500/20">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center transform hover:scale-110 transition-transform cursor-pointer shadow-lg shadow-purple-500/50">
                  <BookOpen size={28} />
                </div>
                <div>
                  <h1 className="text-4xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">LearnQuest</h1>
                  <p className="text-sm text-slate-400">Master any skill, level up your life</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-5 py-3 rounded-xl bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 backdrop-blur-sm flex items-center gap-2 hover:shadow-2xl hover:shadow-yellow-500/50 transition-all cursor-pointer hover:scale-105 duration-300">
                  <Zap size={18} className="text-yellow-400 animate-pulse" />
                  <span className="font-bold text-lg">{userXP.toLocaleString()}</span>
                  <span className="text-yellow-300 text-sm font-medium">XP</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-xl hover:scale-105 transition-transform cursor-pointer shadow-lg shadow-purple-500/50">
                  {userLevel}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-3">
              <div className="group p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/20 relative overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-purple-600/0 to-purple-600/0 group-hover:from-purple-600/10 group-hover:to-purple-600/20 transition-all duration-300"></div>
                <div className="relative">
                  <div className="text-slate-400 text-sm mb-1 font-medium">Level</div>
                  <div className="text-3xl font-bold text-purple-400">{userLevel}</div>
                  <div className="text-xs text-slate-500 mt-1">Progress: {userXP % 1000}/1000</div>
                </div>
              </div>
              <div className="group p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-pink-500/50 transition-all hover:shadow-lg hover:shadow-pink-500/20 relative overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600/0 via-pink-600/0 to-pink-600/0 group-hover:from-pink-600/10 group-hover:to-pink-600/20 transition-all duration-300"></div>
                <div className="relative">
                  <div className="text-slate-400 text-sm mb-1 font-medium">Streak</div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-pink-400">{streak}</span>
                    <Flame size={24} className="text-orange-400 animate-pulse" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Keep it going!</div>
                </div>
              </div>
              <div className="group p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20 relative overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/0 via-cyan-600/0 to-cyan-600/0 group-hover:from-cyan-600/10 group-hover:to-cyan-600/20 transition-all duration-300"></div>
                <div className="relative">
                  <div className="text-slate-400 text-sm mb-1 font-medium">Progress</div>
                  <div className="text-3xl font-bold text-cyan-400">{Math.round((completedLessons / totalLessons) * 100)}%</div>
                  <div className="text-xs text-slate-500 mt-1">{completedLessons}/{totalLessons} lessons</div>
                </div>
              </div>
              <div className="group p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-green-500/50 transition-all hover:shadow-lg hover:shadow-green-500/20 relative overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-green-600/0 via-green-600/0 to-green-600/0 group-hover:from-green-600/10 group-hover:to-green-600/20 transition-all duration-300"></div>
                <div className="relative">
                  <div className="text-slate-400 text-sm mb-1 font-medium">Achievements</div>
                  <div className="text-3xl font-bold text-green-400">{achievements.filter(a => a.unlocked).length}</div>
                  <div className="text-xs text-slate-500 mt-1">of {achievements.length}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="max-w-7xl mx-auto px-6 mt-8">
          <div className="flex gap-3 mb-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: '📊' },
              { id: 'courses', label: 'Courses', icon: '📚' },
              { id: 'achievements', label: 'Achievements', icon: '🏆' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 backdrop-blur-sm ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 border border-purple-400/50'
                    : 'bg-slate-900/50 text-slate-300 border border-slate-800/50 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20'
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Floating Particles */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-purple-500 rounded-full opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 pb-12 relative z-10">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Progress Cards */}
              <div className="grid grid-cols-2 gap-6">
                <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-purple-500/20 hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-purple-500/20 border border-purple-500/30">
                      <Target size={24} className="text-purple-400" />
                    </div>
                    <h3 className="text-2xl font-bold">Learning Goals</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-3">
                        <span className="text-sm text-slate-300 font-medium">Overall Progress</span>
                        <span className="text-lg font-bold text-purple-400">{Math.round((completedLessons / totalLessons) * 100)}%</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden border border-slate-600/50">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 transition-all duration-700 relative overflow-hidden"
                          style={{ width: `${(completedLessons / totalLessons) * 100}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-slate-300 space-y-2 mt-6">
                      <p className="flex items-center gap-2">
                        <BookOpen size={16} className="text-cyan-400" />
                        <span>{completedLessons} / {totalLessons} lessons completed</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Trophy size={16} className="text-yellow-400" />
                        <span>{completedCourses} courses mastered</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group p-8 rounded-2xl bg-gradient-to-br from-pink-500/10 to-orange-500/10 backdrop-blur-xl border border-pink-500/20 hover:border-pink-500/50 transition-all hover:shadow-2xl hover:shadow-pink-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-pink-500/20 border border-pink-500/30">
                      <TrendingUp size={24} className="text-pink-400" />
                    </div>
                    <h3 className="text-2xl font-bold">Next Milestone</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-3">
                        <span className="text-sm text-slate-300 font-medium">Level {userLevel + 1}</span>
                        <span className="text-lg font-bold text-pink-400">{userXP % 1000} / 1000 XP</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden border border-slate-600/50">
                        <div
                          className="h-full bg-gradient-to-r from-pink-500 to-orange-500 transition-all duration-700 relative overflow-hidden"
                          style={{ width: `${(userXP % 1000) / 10}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-slate-300 space-y-2 mt-6">
                      <p className="flex items-center gap-2">
                        <Sparkles size={16} className="text-yellow-400" />
                        <span>Keep learning to reach level {userLevel + 1}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Zap size={16} className="text-orange-400" />
                        <span>You're {1000 - (userXP % 1000)} XP away!</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Continue Learning */}
              <div>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                    <BookOpen size={28} className="text-cyan-400" />
                  </div>
                  Continue Learning
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.slice(0, 2).map(course => (
                    <div
                      key={course.id}
                      onClick={() => setSelectedCourse(course)}
                      className="group p-6 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 relative overflow-hidden"
                    >
                      {/* Animated Background Glow */}
                      <div className="absolute -inset-px bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur -z-10"></div>
                      
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{course.icon}</div>
                        <span className={`px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r ${course.color} text-white shadow-lg`}>{course.difficulty}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                      <p className="text-sm text-slate-400 mb-4">{course.description}</p>
                      <div className="mb-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-xs text-slate-400 font-medium">Progress</span>
                          <span className="text-xs font-bold text-purple-400">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden border border-slate-600/50">
                          <div
                            className={`h-full bg-gradient-to-r ${course.color} transition-all duration-500 relative overflow-hidden`}
                            style={{ width: `${course.progress}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                      <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/30 text-sm font-bold transition-all duration-300 group-hover:text-purple-300">
                        View Course →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                  <BookOpen size={28} className="text-cyan-400" />
                </div>
                All Courses
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(course => (
                  <div
                    key={course.id}
                    onClick={() => setSelectedCourse(course)}
                    className="group p-6 rounded-2xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 relative overflow-hidden"
                  >
                    {/* Animated Background Glow */}
                    <div className="absolute -inset-px bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur -z-10"></div>
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-6xl group-hover:scale-125 transition-transform duration-300">{course.icon}</div>
                      <span className={`px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r ${course.color} text-white shadow-lg`}>{course.difficulty}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                    <p className="text-sm text-slate-400 mb-4">{course.description}</p>
                    <div className="mb-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-xs text-slate-400 font-medium">Progress</span>
                        <span className="text-xs font-bold text-purple-400">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden border border-slate-600/50">
                        <div
                          className={`h-full bg-gradient-to-r ${course.color} transition-all duration-500 relative overflow-hidden`}
                          style={{ width: `${course.progress}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 mb-4 font-medium">
                      {course.modules.reduce((acc, m) => acc + m.completedLessons, 0)} / {course.modules.reduce((acc, m) => acc + m.lessons.length, 0)} lessons completed
                    </div>
                    <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/30 text-sm font-bold transition-all duration-300 group-hover:text-purple-300">
                      Explore →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                  <Trophy size={28} className="text-yellow-400" />
                </div>
                Achievements
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map(achievement => (
                  <div
                    key={achievement.id}
                    className={`group p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-1'
                        : 'bg-slate-900/30 border border-slate-700/30 opacity-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`text-6xl ${achievement.unlocked ? 'group-hover:scale-125 transition-transform' : 'opacity-50 grayscale'}`}>{achievement.icon}</div>
                      <div className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
                        achievement.rarity === 'Common' ? 'bg-slate-700/50 text-slate-200 border border-slate-600' :
                        achievement.rarity === 'Uncommon' ? 'bg-green-700/50 text-green-200 border border-green-600' :
                        achievement.rarity === 'Rare' ? 'bg-blue-700/50 text-blue-200 border border-blue-600' :
                        achievement.rarity === 'Epic' ? 'bg-purple-700/50 text-purple-200 border border-purple-600' :
                        'bg-yellow-700/50 text-yellow-200 border border-yellow-600'
                      }`}>
                        {achievement.rarity}
                      </div>
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${achievement.unlocked ? '' : 'text-slate-500'}`}>{achievement.title}</h3>
                    <p className={`text-sm mb-4 ${achievement.unlocked ? 'text-slate-400' : 'text-slate-600'}`}>{achievement.description}</p>
                    {achievement.unlocked && (
                      <div className="text-xs text-slate-400 flex items-center gap-2 font-medium">
                        <CheckCircle2 size={16} className="text-green-400" />
                        Unlocked {achievement.unlockedAt}
                      </div>
                    )}
                    {!achievement.unlocked && (
                      <div className="text-xs text-slate-500 flex items-center gap-2 font-medium">
                        <Lock size={16} />
                        Locked
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Course Detail Modal */}
        {selectedCourse && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-purple-500/30 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-purple-500/30">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-6xl mb-4 transform hover:scale-110 transition-transform">{selectedCourse.icon}</div>
                    <h2 className="text-3xl font-bold mb-2">{selectedCourse.title}</h2>
                    <p className="text-slate-400">{selectedCourse.description}</p>
                  </div>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="text-2xl text-slate-400 hover:text-white transition-colors hover:rotate-90 duration-300"
                  >
                    ✕
                  </button>
                </div>

                <div className="mb-6 p-6 rounded-xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
                  <div className="flex justify-between mb-3">
                    <span className="text-sm text-slate-300 font-medium">Course Progress</span>
                    <span className="text-sm font-bold text-purple-400">{selectedCourse.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden border border-slate-600/50">
                    <div
                      className={`h-full bg-gradient-to-r ${selectedCourse.color} transition-all duration-500`}
                      style={{ width: `${selectedCourse.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-6">
                  {selectedCourse.modules.map(module => (
                    <div key={module.id} className="border border-slate-700/50 rounded-xl overflow-hidden backdrop-blur-sm">
                      <div className="bg-slate-800/50 p-6 border-b border-slate-700/50">
                        <h3 className="text-lg font-bold mb-2">{module.title}</h3>
                        <div className="text-sm text-slate-400 font-medium">
                          {module.completedLessons} / {module.lessons.length} lessons completed
                        </div>
                      </div>
                      <div className="p-6 space-y-3">
                        {module.lessons.map(lesson => (
                          <div key={lesson.id} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-all border border-slate-700/30 hover:border-purple-500/30">
                            <div className="flex items-center gap-4 flex-1">
                              {lesson.completed ? (
                                <CheckCircle2 size={24} className="text-green-400 flex-shrink-0" />
                              ) : (
                                <Circle size={24} className="text-slate-500 flex-shrink-0" />
                              )}
                              <div className="flex-1">
                                <div className="font-semibold">{lesson.title}</div>
                                <div className="text-xs text-slate-400 mt-1 font-medium">{lesson.duration} min • +{lesson.xpReward} XP</div>
                              </div>
                            </div>
                            {!lesson.completed && (
                              <button
                                onClick={() => handleCompleteLesson(selectedCourse.id, module.id, lesson.id)}
                                className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-sm whitespace-nowrap"
                              >
                                Start Lesson
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedCourse(null)}
                  className="w-full mt-8 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(15px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.5); }
          50% { box-shadow: 0 0 30px rgba(168, 85, 247, 0.8); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  );
};

export default App;