import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // Theme
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

      // User
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),

      // Cart
      cart: [],
      addToCart: (course) => {
        const { cart } = get();
        if (!cart.find(item => item.id === course.id)) {
          set({ cart: [...cart, course] });
        }
      },
      removeFromCart: (courseId) => {
        const { cart } = get();
        set({ cart: cart.filter(item => item.id !== courseId) });
      },
      clearCart: () => set({ cart: [] }),

      // Progress tracking
      progress: {},
      updateProgress: (courseId, lessonId, completed) => {
        const { progress } = get();
        const courseProgress = progress[courseId] || {};
        courseProgress[lessonId] = completed;
        set({ 
          progress: { 
            ...progress, 
            [courseId]: courseProgress 
          } 
        });
      },
      getCourseProgress: (courseId) => {
        const { progress } = get();
        return progress[courseId] || {};
      },

      // UI State
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      // Search and filters
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      selectedCategory: null,
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      
      selectedDifficulty: null,
      setSelectedDifficulty: (difficulty) => set({ selectedDifficulty: difficulty }),
      
      priceFilter: 'all',
      setPriceFilter: (filter) => set({ priceFilter: filter }),
      
      sortBy: 'relevance',
      setSortBy: (sort) => set({ sortBy: sort }),

      // Current course player state
      currentCourse: null,
      setCurrentCourse: (course) => set({ currentCourse: course }),
      
      currentLesson: null,
      setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
      
      playerSidebarOpen: true,
      setPlayerSidebarOpen: (open) => set({ playerSidebarOpen: open }),

      // Notifications
      notifications: [],
      addNotification: (notification) => {
        const { notifications } = get();
        const id = Date.now().toString();
        set({ 
          notifications: [...notifications, { id, ...notification }] 
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
          const { notifications } = get();
          set({ 
            notifications: notifications.filter(n => n.id !== id) 
          });
        }, 5000);
      },
      removeNotification: (id) => {
        const { notifications } = get();
        set({ 
          notifications: notifications.filter(n => n.id !== id) 
        });
      },
    }),
    {
      name: 'akademi-istanbul-storage',
      partialize: (state) => ({
        isDarkMode: state.isDarkMode,
        user: state.user,
        cart: state.cart,
        progress: state.progress,
      }),
    }
  )
);
