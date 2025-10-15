import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Settings,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  Search,
  Menu,
  X,
  BookOpen,
  FileText,
  MessageCircle,
  Download,
  Save,
  Trash2,
  Plus
} from 'lucide-react';
import { useStore } from '../store/useStore';

// Import mock data
import coursesData from '../data/courses.json';

// Import all curriculum files
import curriculum1 from '../data/curriculum/1.json';
import curriculum2 from '../data/curriculum/2.json';
import curriculum3 from '../data/curriculum/3.json';
import curriculum4 from '../data/curriculum/4.json';
import curriculum5 from '../data/curriculum/5.json';
import curriculum6 from '../data/curriculum/6.json';
import curriculum7 from '../data/curriculum/7.json';
import curriculum8 from '../data/curriculum/8.json';
import curriculum9 from '../data/curriculum/9.json';
import curriculum10 from '../data/curriculum/10.json';
import curriculum11 from '../data/curriculum/11.json';
import curriculum12 from '../data/curriculum/12.json';

// Curriculum mapping
const curriculumMap = {
  '1': curriculum1,
  '2': curriculum2,
  '3': curriculum3,
  '4': curriculum4,
  '5': curriculum5,
  '6': curriculum6,
  '7': curriculum7,
  '8': curriculum8,
  '9': curriculum9,
  '10': curriculum10,
  '11': curriculum11,
  '12': curriculum12
};

const CoursePlayer = () => {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [curriculum, setCurriculum] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoRef, setVideoRef] = useState(null);
  const [videoCurrentTime, setVideoCurrentTime] = useState(0);
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [expandedWeeks, setExpandedWeeks] = useState(new Set(['week-1']));
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [courseProgress, setCourseProgress] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  const { 
    playerSidebarOpen, 
    setPlayerSidebarOpen
  } = useStore();

  // Progress tracking functions
  const calculateProgress = () => {
    if (!curriculum?.weeks) return 0;
    const totalLessons = curriculum.weeks.reduce((total, week) => total + (week.lessons?.length || 0), 0);
    const completedCount = completedLessons.size;
    return totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  };

  const isWeekUnlocked = (weekIndex) => {
    if (!curriculum?.weeks) return false;
    if (weekIndex === 0) return true; // First week is always unlocked
    
    // Check if previous week is completed
    const previousWeek = curriculum.weeks[weekIndex - 1];
    if (!previousWeek) return false;
    
    return previousWeek.lessons.every(lesson => completedLessons.has(lesson.id));
  };

  const isLessonUnlocked = (lesson, weekIndex) => {
    if (!curriculum?.weeks || !isWeekUnlocked(weekIndex)) return false;
    
    // First lesson of unlocked week is always available
    const weekLessons = curriculum.weeks[weekIndex]?.lessons;
    if (!weekLessons) return false;
    
    const lessonIndex = weekLessons.findIndex(l => l.id === lesson.id);
    
    if (lessonIndex === 0) return true;
    
    // Check if previous lesson in same week is completed
    const previousLesson = weekLessons[lessonIndex - 1];
    return previousLesson ? completedLessons.has(previousLesson.id) : false;
  };

  const markLessonComplete = (lessonId) => {
    setCompletedLessons(prev => {
      const newSet = new Set(prev);
      newSet.add(lessonId);
      
      // Save to localStorage
      const savedProgress = JSON.parse(localStorage.getItem('ai_course_progress') || '{}');
      savedProgress[course?.id] = Array.from(newSet);
      localStorage.setItem('ai_course_progress', JSON.stringify(savedProgress));
      
      return newSet;
    });
  };

  // Notes functions
  const addNote = () => {
    if (newNote.trim() && currentLesson) {
      const note = {
        id: Date.now().toString(),
        lessonId: currentLesson.id,
        text: newNote.trim(),
        timestamp: new Date().toISOString()
      };
      setNotes(prev => [note, ...prev]);
      setNewNote('');
      
      // Save to localStorage
      const savedNotes = JSON.parse(localStorage.getItem('ai_notes') || '[]');
      savedNotes.push(note);
      localStorage.setItem('ai_notes', JSON.stringify(savedNotes));
    }
  };

  const deleteNote = (index) => {
    const lessonNotes = notes.filter(note => note.lessonId === currentLesson.id);
    const noteToDelete = lessonNotes[index];
    
    setNotes(prev => prev.filter(note => note.id !== noteToDelete.id));
    
    // Update localStorage
    const savedNotes = JSON.parse(localStorage.getItem('ai_notes') || '[]');
    const updatedNotes = savedNotes.filter(note => note.id !== noteToDelete.id);
    localStorage.setItem('ai_notes', JSON.stringify(updatedNotes));
  };

  useEffect(() => {
    // Find course by slug
    const foundCourse = coursesData.find(c => c.slug === slug);
    if (foundCourse) {
      setCourse(foundCourse);
      
      // Load curriculum from mapping
      const curriculumData = curriculumMap[foundCourse.id];
      if (curriculumData) {
        setCurriculum(curriculumData);
        
        // Load progress from localStorage
        const savedProgress = JSON.parse(localStorage.getItem('ai_course_progress') || '{}');
        let courseProgress = savedProgress[foundCourse.id] || [];
        
        // Demo: Set React course (id: 1) as completed for demonstration
        if (foundCourse.id === '1' && courseProgress.length === 0) {
          const allLessonIds = curriculumData.weeks.flatMap(week => week.lessons.map(lesson => lesson.id));
          courseProgress = allLessonIds;
          // Save to localStorage
          savedProgress[foundCourse.id] = courseProgress;
          localStorage.setItem('ai_course_progress', JSON.stringify(savedProgress));
        }
        
        setCompletedLessons(new Set(courseProgress));
        
        // Set first lesson as current
        if (curriculumData.weeks.length > 0 && curriculumData.weeks[0].lessons.length > 0) {
          const firstLesson = curriculumData.weeks[0].lessons[0];
          setCurrentLesson(firstLesson);
          setCurrentWeek(curriculumData.weeks[0]);
        }
      } else {
        console.error('Curriculum not found for course:', foundCourse.id);
        setCurriculum(null);
      }
    }
    
    // Load notes from localStorage
    const savedNotes = JSON.parse(localStorage.getItem('ai_notes') || '[]');
    setNotes(savedNotes);
  }, [slug]);

  // Handle video loading when lesson changes
  useEffect(() => {
    if (videoRef && currentLesson) {
      // Reset video state
      setCurrentTime(0);
      setVideoCurrentTime(0);
      setIsVideoLoading(true);
      setIsPlaying(false);
      
      // Load the new video
      videoRef.load();
    }
  }, [currentLesson, videoRef]);

  // Handle fullscreen events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Update course progress when completed lessons change
  useEffect(() => {
    setCourseProgress(calculateProgress());
  }, [completedLessons, curriculum]);

  // Save progress periodically (every 5 seconds)
  useEffect(() => {
    if (!currentLesson || !videoRef) return;
    
    const interval = setInterval(() => {
      if (videoRef.currentTime > 0) {
        const progressKey = `ai_video_progress_${currentLesson.id}`;
        localStorage.setItem(progressKey, videoRef.currentTime.toString());
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [currentLesson, videoRef]);

  const handleLessonClick = (lesson, week) => {
    // Pause current video if playing
    if (videoRef && isPlaying) {
      videoRef.pause();
    }
    
    setCurrentLesson(lesson);
    setCurrentWeek(week);
    setCurrentTime(0);
    setVideoCurrentTime(0);
    setIsVideoLoading(true);
    setIsPlaying(false); // Don't auto-play, let user control
    
    // Small delay to ensure video element is ready
    setTimeout(() => {
      if (videoRef) {
        videoRef.load();
      }
    }, 100);
  };

  const togglePlayPause = async () => {
    if (videoRef) {
      try {
        if (isPlaying) {
          videoRef.pause();
          setIsPlaying(false);
        } else {
          await videoRef.play();
          setIsPlaying(true);
        }
      } catch (error) {
        console.error('Video play error:', error);
        setIsPlaying(false);
        setIsVideoLoading(false);
      }
    }
  };

  const toggleFullscreen = async () => {
    if (!videoRef) return;
    
    try {
      if (!document.fullscreenElement) {
        // Enter fullscreen
        if (videoRef.requestFullscreen) {
          await videoRef.requestFullscreen();
        } else if (videoRef.webkitRequestFullscreen) {
          await videoRef.webkitRequestFullscreen();
        } else if (videoRef.msRequestFullscreen) {
          await videoRef.msRequestFullscreen();
        }
        setIsFullscreen(true);
      } else {
        // Exit fullscreen
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          await document.msExitFullscreen();
        }
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  };

  const handleTimeUpdate = (e) => {
    const time = e.target.currentTime;
    setCurrentTime(time);
    setVideoCurrentTime(time);
  };

  const handleLoadedMetadata = (e) => {
    setDuration(e.target.duration);
    setIsVideoLoading(false);
    
    // Load saved progress from localStorage
    if (currentLesson) {
      const progressKey = `ai_video_progress_${currentLesson.id}`;
      const savedTime = localStorage.getItem(progressKey);
      if (savedTime) {
        const time = parseFloat(savedTime);
        if (time > 0 && time < e.target.duration) {
          e.target.currentTime = time;
          setCurrentTime(time);
          setVideoCurrentTime(time);
        }
      }
    }
  };

  const handleProgressClick = (e) => {
    if (videoRef) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const newTime = (clickX / width) * duration;
      videoRef.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleWeek = (weekId) => {
    const newExpanded = new Set(expandedWeeks);
    if (newExpanded.has(weekId)) {
      newExpanded.delete(weekId);
    } else {
      newExpanded.add(weekId);
    }
    setExpandedWeeks(newExpanded);
  };


  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getNextLesson = () => {
    if (!curriculum) return null;
    
    for (let week of curriculum.weeks) {
      for (let i = 0; i < week.lessons.length; i++) {
        if (week.lessons[i].id === currentLesson?.id) {
          // Check if there's a next lesson in the same week
          if (i < week.lessons.length - 1) {
            return week.lessons[i + 1];
          }
          // Check next week
          const currentWeekIndex = curriculum.weeks.indexOf(week);
          if (currentWeekIndex < curriculum.weeks.length - 1) {
            const nextWeek = curriculum.weeks[currentWeekIndex + 1];
            if (nextWeek.lessons.length > 0) {
              return nextWeek.lessons[0];
            }
          }
        }
      }
    }
    return null;
  };

  const getPreviousLesson = () => {
    if (!curriculum) return null;
    
    for (let week of curriculum.weeks) {
      for (let i = 0; i < week.lessons.length; i++) {
        if (week.lessons[i].id === currentLesson?.id) {
          // Check if there's a previous lesson in the same week
          if (i > 0) {
            return week.lessons[i - 1];
          }
          // Check previous week
          const currentWeekIndex = curriculum.weeks.indexOf(week);
          if (currentWeekIndex > 0) {
            const prevWeek = curriculum.weeks[currentWeekIndex - 1];
            if (prevWeek.lessons.length > 0) {
              return prevWeek.lessons[prevWeek.lessons.length - 1];
            }
          }
        }
      }
    }
    return null;
  };

  const goToNextLesson = () => {
    const nextLesson = getNextLesson();
    if (nextLesson) {
      const nextWeek = curriculum.weeks.find(w => w.lessons.some(l => l.id === nextLesson.id));
      handleLessonClick(nextLesson, nextWeek);
    }
  };

  const goToPreviousLesson = () => {
    const prevLesson = getPreviousLesson();
    if (prevLesson) {
      const prevWeek = curriculum.weeks.find(w => w.lessons.some(l => l.id === prevLesson.id));
      handleLessonClick(prevLesson, prevWeek);
    }
  };

  // Remove unused progress variable

  if (!course || !curriculum) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Kurs bulunamadı
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Aradığınız kurs mevcut değil veya kaldırılmış olabilir.
          </p>
          <Link to="/catalog" className="btn-primary">
            Tüm Kursları Gör
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setPlayerSidebarOpen(!playerSidebarOpen)}
              className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              {playerSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {course.title}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {currentLesson?.title}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {playerSidebarOpen && (
          <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">

            {/* Curriculum */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Kurs İçeriği
                </h3>
                
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Kurs İlerlemesi
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {courseProgress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${courseProgress}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {curriculum?.weeks?.map((week, weekIndex) => {
                    const isUnlocked = isWeekUnlocked(weekIndex);
                    const completedInWeek = week.lessons.filter(lesson => completedLessons.has(lesson.id)).length;
                    
                    return (
                      <div key={week.id} className={`border rounded-lg ${
                        isUnlocked 
                          ? 'border-gray-200 dark:border-gray-700' 
                          : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800'
                      }`}>
                        <button
                          onClick={() => isUnlocked && toggleWeek(week.id)}
                          disabled={!isUnlocked}
                          className={`w-full p-3 text-left transition-colors ${
                            isUnlocked 
                              ? 'hover:bg-gray-50 dark:hover:bg-gray-700' 
                              : 'cursor-not-allowed opacity-60'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                isUnlocked 
                                  ? 'bg-primary-100 dark:bg-primary-900/20' 
                                  : 'bg-gray-200 dark:bg-gray-600'
                              }`}>
                                {isUnlocked ? (
                                  <span className="text-primary-600 dark:text-primary-400 text-xs font-bold">
                                    {weekIndex + 1}
                                  </span>
                                ) : (
                                  <span className="text-gray-400 text-xs">🔒</span>
                                )}
                              </div>
                              <div>
                                <h4 className={`font-medium text-sm ${
                                  isUnlocked 
                                    ? 'text-gray-900 dark:text-gray-100' 
                                    : 'text-gray-500 dark:text-gray-400'
                                }`}>
                                  {week.title}
                                </h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {completedInWeek}/{week.lessons.length} ders tamamlandı
                                </p>
                              </div>
                            </div>
                            <div>
                              {expandedWeeks.has(week.id) ? (
                            <ChevronLeft className="w-4 h-4 text-gray-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          )}
                            </div>
                          </div>
                        </button>
                      
                      {expandedWeeks.has(week.id) && isUnlocked && (
                        <div className="border-t border-gray-200 dark:border-gray-700">
                          {week.lessons.map((lesson) => {
                            const isUnlockedLesson = isLessonUnlocked(lesson, weekIndex);
                            const isCompleted = completedLessons.has(lesson.id);
                            
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => isUnlockedLesson && handleLessonClick(lesson, week)}
                                disabled={!isUnlockedLesson}
                                className={`w-full p-3 text-left transition-colors ${
                                  !isUnlockedLesson 
                                    ? 'cursor-not-allowed opacity-50' 
                                    : currentLesson?.id === lesson.id 
                                      ? 'bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500' 
                                      : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-3">
                                    <div className="flex-shrink-0">
                                      {isCompleted ? (
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                      ) : !isUnlockedLesson ? (
                                        <span className="text-gray-400 text-xs">🔒</span>
                                      ) : (
                                        <Play className="w-4 h-4 text-gray-400" />
                                      )}
                                    </div>
                                    <div>
                                      <h5 className={`text-sm font-medium ${
                                        isUnlockedLesson 
                                          ? 'text-gray-900 dark:text-gray-100' 
                                          : 'text-gray-500 dark:text-gray-400'
                                      }`}>
                                        {lesson.title}
                                      </h5>
                                      <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {lesson.duration}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
                </div>
                
                {/* Certificate Section */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className={`border rounded-lg ${
                    courseProgress === 100 
                      ? 'border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/20' 
                      : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800'
                  }`}>
                    <button
                      onClick={() => courseProgress === 100 && setShowCertificate(true)}
                      disabled={courseProgress !== 100}
                      className={`w-full p-3 text-left transition-colors ${
                        courseProgress === 100 
                          ? 'hover:bg-green-100 dark:hover:bg-green-800/30' 
                          : 'cursor-not-allowed opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            courseProgress === 100 
                              ? 'bg-green-100 dark:bg-green-900/20' 
                              : 'bg-gray-200 dark:bg-gray-600'
                          }`}>
                            {courseProgress === 100 ? (
                              <span className="text-green-600 dark:text-green-400 text-xs">📜</span>
                            ) : (
                              <span className="text-gray-400 text-xs">🔒</span>
                            )}
                          </div>
                          <div>
                            <h4 className={`font-medium text-sm ${
                              courseProgress === 100 
                                ? 'text-green-900 dark:text-green-100' 
                                : 'text-gray-500 dark:text-gray-400'
                            }`}>
                              Sertifika
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {courseProgress === 100 ? 'Sertifikaya başvur' : `${courseProgress}% tamamlandı`}
                            </p>
                          </div>
                        </div>
                        {courseProgress === 100 ? (
                          <span className="text-green-600 dark:text-green-400 text-xs">✓</span>
                        ) : (
                          <span className="text-gray-400 text-xs">🔒</span>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video Player */}
          <div className="flex-1 bg-black relative min-h-0">
            {currentLesson ? (
              <div className="relative w-full h-full">
                <video
                  ref={setVideoRef}
                  src={currentLesson.videoUrl}
                  className="w-full h-full object-contain"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onLoadStart={() => setIsVideoLoading(true)}
                  onCanPlay={() => setIsVideoLoading(false)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={(e) => {
                    console.error('Video error:', e);
                    setIsVideoLoading(false);
                  }}
                  onStalled={() => {
                    console.log('Video stalled, attempting to recover...');
                    if (videoRef && isPlaying) {
                      videoRef.load();
                    }
                  }}
                  muted={isMuted}
                  controls={false}
                  preload="metadata"
                  playsInline
                  crossOrigin="anonymous"
                  poster=""
                />
                
                {/* Loading Indicator */}
                {isVideoLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  </div>
                )}
                
                {/* Video Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  {/* Progress Bar */}
                  <div 
                    className="w-full h-1 bg-gray-600 rounded-full mb-4 cursor-pointer"
                    onClick={handleProgressClick}
                  >
                    <div 
                      className="h-full bg-primary-500 rounded-full transition-all"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                  
                  {/* Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={togglePlayPause}
                        className="text-white hover:text-gray-300 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                      </button>
                      
                      <button
                        onClick={() => {
                          if (videoRef) {
                            videoRef.muted = !isMuted;
                            setIsMuted(!isMuted);
                          }
                        }}
                        className="text-white hover:text-gray-300 transition-colors"
                      >
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      
                      <span className="text-white text-sm">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={goToPreviousLesson}
                        disabled={!getPreviousLesson()}
                        className="text-white hover:text-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      
                      <button
                        onClick={goToNextLesson}
                        disabled={!getNextLesson()}
                        className="text-white hover:text-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      
                      <button
                        onClick={toggleFullscreen}
                        className="text-white hover:text-gray-300 transition-colors"
                        title={isFullscreen ? "Küçült" : "Büyüt"}
                      >
                        <Maximize className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-white">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Bir ders seçin</p>
                </div>
              </div>
            )}
          </div>

          {/* Lesson Info */}
          <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6 flex-shrink-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {currentLesson?.title || 'Ders Seçin'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {currentLesson?.description || 'Sol menüden bir ders seçerek öğrenmeye başlayın.'}
                </p>
                
                {currentLesson && (
                  <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{currentLesson.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{currentWeek?.title}</span>
                    </div>
                  </div>
                )}
              </div>
              
              {currentLesson && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => markLessonComplete(currentLesson.id)}
                    className="btn-secondary text-sm"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Tamamlandı Olarak İşaretle
                  </button>
                  <button 
                    onClick={() => setShowNotes(!showNotes)}
                    className={`text-sm ${showNotes ? 'btn-primary' : 'btn-outline'}`}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Notlar
                  </button>
                  <button className="btn-outline text-sm">
                    <Download className="w-4 h-4 mr-2" />
                    İndir
                  </button>
                </div>
              )}
              
            </div>
          </div>

          {/* Notes Editor */}
          {showNotes && currentLesson && (
            <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6 flex-shrink-0 max-h-96 overflow-y-auto">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Ders Notları
                </h3>
                
                {/* Add New Note */}
                <div className="mb-6">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Yeni not ekle..."
                      className="flex-1 input-field"
                      onKeyPress={(e) => e.key === 'Enter' && addNote()}
                    />
                    <button
                      onClick={addNote}
                      disabled={!newNote.trim()}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Notes List */}
                <div className="space-y-3">
                  {notes.filter(note => note.lessonId === currentLesson.id).map((note, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <p className="text-gray-900 dark:text-gray-100 flex-1">{note.text}</p>
                        <button
                          onClick={() => deleteNote(index)}
                          className="text-gray-400 hover:text-red-500 ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        {new Date(note.timestamp).toLocaleString('tr-TR')}
                      </div>
                    </div>
                  ))}
                  
                  {notes.filter(note => note.lessonId === currentLesson.id).length === 0 && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Henüz not eklenmemiş</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🏆</span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Tebrikler!
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                <strong>{course?.title}</strong> kursunu başarıyla tamamladınız! 
                Sertifikanızı almak için aşağıdaki bilgileri doldurun.
              </p>
              
              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Ad Soyad"
                  className="w-full input-field"
                />
                <input
                  type="email"
                  placeholder="E-posta Adresi"
                  className="w-full input-field"
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCertificate(false)}
                  className="flex-1 btn-outline"
                >
                  İptal
                </button>
                <button
                  onClick={() => {
                    // Handle certificate generation
                    alert('Sertifika talebiniz alındı! E-posta adresinize gönderilecektir.');
                    setShowCertificate(false);
                  }}
                  className="flex-1 btn-primary"
                >
                  Sertifika Al
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursePlayer;