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
import curriculumData from '../data/curriculum/1.json';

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
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedWeeks, setExpandedWeeks] = useState(new Set(['week-1']));
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  const { 
    playerSidebarOpen, 
    setPlayerSidebarOpen, 
    updateProgress, 
    getCourseProgress 
  } = useStore();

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
      setCurriculum(curriculumData);
      
      // Set first lesson as current
      if (curriculumData.weeks.length > 0 && curriculumData.weeks[0].lessons.length > 0) {
        const firstLesson = curriculumData.weeks[0].lessons[0];
        setCurrentLesson(firstLesson);
        setCurrentWeek(curriculumData.weeks[0]);
      }
    }
    
    // Load notes from localStorage
    const savedNotes = JSON.parse(localStorage.getItem('ai_notes') || '[]');
    setNotes(savedNotes);
  }, [slug]);

  // Auto-play when lesson changes
  useEffect(() => {
    if (videoRef && currentLesson && isPlaying) {
      videoRef.currentTime = videoCurrentTime;
      videoRef.play().catch(console.error);
    }
  }, [currentLesson, videoRef, isPlaying, videoCurrentTime]);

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
    setCurrentLesson(lesson);
    setCurrentWeek(week);
    setCurrentTime(0);
    setVideoCurrentTime(0);
    setIsVideoLoading(true);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    if (videoRef) {
      if (isPlaying) {
        videoRef.pause();
      } else {
        videoRef.play();
      }
      setIsPlaying(!isPlaying);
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
        e.target.currentTime = time;
        setCurrentTime(time);
        setVideoCurrentTime(time);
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

  const markLessonComplete = (lessonId) => {
    updateProgress(course.id, lessonId, true);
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

  const progress = getCourseProgress(course?.id || '');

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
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

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        {playerSidebarOpen && (
          <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
            {/* Search */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Derslerde ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Curriculum */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Kurs İçeriği
                </h3>
                
                <div className="space-y-2">
                  {curriculum.weeks.map((week) => (
                    <div key={week.id} className="border border-gray-200 dark:border-gray-700 rounded-lg">
                      <button
                        onClick={() => toggleWeek(week.id)}
                        className="w-full p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                              {week.title}
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {week.lessons.length} ders
                            </p>
                          </div>
                          {expandedWeeks.has(week.id) ? (
                            <ChevronLeft className="w-4 h-4 text-gray-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                      </button>
                      
                      {expandedWeeks.has(week.id) && (
                        <div className="border-t border-gray-200 dark:border-gray-700">
                          {week.lessons.map((lesson) => (
                            <button
                              key={lesson.id}
                              onClick={() => handleLessonClick(lesson, week)}
                              className={`w-full p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                                currentLesson?.id === lesson.id 
                                  ? 'bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500' 
                                  : ''
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="flex-shrink-0">
                                    {progress[lesson.id] ? (
                                      <CheckCircle className="w-4 h-4 text-green-500" />
                                    ) : (
                                      <Play className="w-4 h-4 text-gray-400" />
                                    )}
                                  </div>
                                  <div>
                                    <h5 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                      {lesson.title}
                                    </h5>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                      {lesson.duration}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="flex-1 bg-black relative">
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
                  muted={isMuted}
                  controls={false}
                  preload="metadata"
                  playsInline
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
                        onClick={() => setIsFullscreen(!isFullscreen)}
                        className="text-white hover:text-gray-300 transition-colors"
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
          <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6">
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
            <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6">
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
    </div>
  );
};

export default CoursePlayer;
