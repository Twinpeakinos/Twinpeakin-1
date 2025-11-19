/**  
 * Analytics Engine - Tracks user behavior and personality exploration patterns  
 * Sends aggregated data to cloud for insights  
 */  
  
export class AnalyticsEngine {  
    events: any[];
    sessionId: string;
    userId: string | null;
    sessionStart: Date;
    maxEventsBuffer: number;
    flushInterval: number;
    isEnabled: boolean;
    batchQueue: any[];
    flushTimer: any;

    constructor() {  
        this.events = [];  
        this.sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;  
        this.userId = null;  
        this.sessionStart = new Date();  
        this.maxEventsBuffer = 500;  
        this.flushInterval = 30000; // Flush every 30 seconds  
        this.isEnabled = true;  
        this.batchQueue = [];  
    }  
  
    /**  
     * Initialize analytics  
     */  
    initialize(userId: string | null) {  
        // @ts-ignore
        this.userId = userId || (window as any).userIdentifier || `guest_${Math.random().toString(36).substr(2, 9)}`;  
        this.startFlushTimer();  
        console.log(`Analytics initialized for session ${this.sessionId}`);  
    }  
  
    /**  
     * Track event  
     */  
    trackEvent(eventName: string, eventData = {}) {  
        if (!this.isEnabled) return;  
  
        const event = {  
            id: `event_${Date.now()}_${Math.random()}`,  
            name: eventName,  
            data: eventData,  
            timestamp: new Date().toISOString(),  
            sessionId: this.sessionId,  
            userId: this.userId,  
            userAgent: navigator.userAgent.substring(0, 100)  
        };  
  
        this.events.push(event);  
        console.log(`[Analytics] ${eventName}`, eventData);

        if (this.events.length >= this.maxEventsBuffer) {  
            this.flushEvents();  
        }  
    }  
  
    /**  
     * Track personality view  
     */  
    trackPersonalityView(mbtiType: string, duration = 0) {  
        this.trackEvent('personality_viewed', {  
            mbtiType,  
            duration,  
            viewedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track comparison action  
     */  
    trackComparison(type1: string, type2: string) {  
        this.trackEvent('comparison_created', {  
            type1,  
            type2,  
            comparedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track match finder usage  
     */  
    trackMatchFinder(selectedType: string) {  
        this.trackEvent('match_finder_used', {  
            selectedType,  
            usedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track statistics view  
     */  
    trackStatisticsView(statsType: string) {  
        this.trackEvent('statistics_viewed', {  
            statisticsType: statsType,  
            viewedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track quiz completion  
     */  
    trackQuizCompletion(resultType: string, duration: number) {  
        this.trackEvent('quiz_completed', {  
            resultType,  
            duration,  
            completedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track user engagement  
     */  
    trackEngagement(engagementType: string, duration = 0) {  
        this.trackEvent('user_engagement', {  
            engagementType,  
            duration,  
            engagedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track error  
     */  
    trackError(errorType: string, errorMessage: string, stackTrace: string | null = null) {  
        this.trackEvent('error_occurred', {  
            errorType,  
            errorMessage,  
            stackTrace: stackTrace ? stackTrace.substring(0, 500) : null,  
            errorAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track API call failure  
     */  
    trackAPIError(url: string, status: number, error: string) {  
        this.trackEvent('api_error', {  
            url: url.substring(0, 200),  
            status,  
            error: error.substring(0, 200),  
            errorAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track favorites interaction  
     */  
    trackFavoriteAction(mbtiType: string, action: 'added' | 'removed') {  
        this.trackEvent('favorite_action', {  
            mbtiType,  
            action, // 'added' or 'removed'  
            actionAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track notification interaction  
     */  
    trackNotificationInteraction(notificationType: string, action: string) {  
        this.trackEvent('notification_interaction', {  
            notificationType,  
            action, // 'viewed', 'dismissed', 'clicked'  
            actionAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Track feature usage  
     */  
    trackFeatureUsage(featureName: string, metadata = {}) {  
        this.trackEvent('feature_used', {  
            featureName,  
            metadata,  
            usedAt: new Date().toISOString()  
        });  
    }  
  
    /**  
     * Get session duration  
     */  
    getSessionDuration() {  
        const now = new Date();  
        return (now.getTime() - this.sessionStart.getTime()) / 1000; // seconds  
    }  
  
    /**  
     * Get event statistics  
     */  
    getEventStatistics() {  
        const stats = {  
            totalEvents: this.events.length,  
            byType: {} as Record<string, number>,  
            sessionDuration: this.getSessionDuration(),  
            lastEvent: this.events[this.events.length - 1]?.timestamp  
        };  
  
        this.events.forEach(event => {  
            if (!stats.byType[event.name]) {  
                stats.byType[event.name] = 0;  
            }  
            stats.byType[event.name]++;  
        });  
  
        return stats;  
    }  
  
    /**  
     * Flush events to storage  
     */  
    async flushEvents() {  
        if (this.events.length === 0) return;  
  
        const batch = {  
            batchId: `batch_${Date.now()}`,  
            sessionId: this.sessionId,  
            userId: this.userId,  
            events: [...this.events],  
            timestamp: new Date().toISOString()  
        };  
  
        this.batchQueue.push(batch);  
  
        try {  
            await this.saveBatchToStorage(batch);  
            await this.sendBatchToCloud(batch);  
            this.events = [];  
            // console.log(`📊 Flushed ${batch.events.length} analytics events`);  
        } catch (error) {  
            console.warn('Error flushing analytics events:', error);  
        }  
    }  
  
    /**  
     * Save batch to local storage  
     */  
    async saveBatchToStorage(batch: any) {  
        try {  
            const key = `analytics_batch_${batch.batchId}`;  
            // Mock serverStorage check
            // if (typeof serverStorage !== 'undefined') {  
            //     await serverStorage.setItem(key, JSON.stringify(batch));  
            // } else {  
                localStorage.setItem(key, JSON.stringify(batch));  
            // }  
        } catch (error) {  
            console.warn('Error saving analytics batch to storage:', error);  
        }  
    }  
  
    /**  
     * Send batch to cloud (mock implementation)  
     */  
    async sendBatchToCloud(batch: any) {  
        try {  
            // Mock boolDocRef check
            // if (typeof boolDocRef === 'undefined') {  
            //     return;  
            // }  
  
            // await boolDocRef.update({  
            //     [`analytics.${batch.batchId}`]: batch  
            // });  
            
            // Mock cloud send
            // console.log("Simulating cloud send for batch", batch.batchId);
        } catch (error) {  
            console.warn('Error sending analytics to cloud:', error);  
        }  
    }  
  
    /**  
     * Start automatic flush timer  
     */  
    startFlushTimer() {  
        if (this.flushTimer) clearInterval(this.flushTimer);
        this.flushTimer = setInterval(() => {  
            this.flushEvents();  
        }, this.flushInterval);  
    }  
  
    /**  
     * Get all events  
     */  
    getAllEvents() {  
        return [...this.events];  
    }  
  
    /**  
     * Export analytics data  
     */  
    exportAnalytics() {  
        return {  
            sessionId: this.sessionId,  
            userId: this.userId,  
            sessionStart: this.sessionStart.toISOString(),  
            sessionDuration: this.getSessionDuration(),  
            totalEvents: this.events.length,  
            events: this.events,  
            statistics: this.getEventStatistics(),  
            exportedAt: new Date().toISOString()  
        };  
    }  
  
    /**  
     * Clear all events  
     */  
    clearEvents() {  
        this.events = [];  
        this.batchQueue = [];  
    }  
  
    /**  
     * Enable/disable analytics  
     */  
    setEnabled(enabled: boolean) {  
        this.isEnabled = enabled;  
    }  
  
    /**  
     * Get most viewed personality types  
     */  
    getMostViewedTypes() {  
        const typeViews: Record<string, number> = {};  
  
        this.events  
            .filter(e => e.name === 'personality_viewed')  
            .forEach(e => {  
                const type = e.data.mbtiType;  
                typeViews[type] = (typeViews[type] || 0) + 1;  
            });  
  
        return Object.entries(typeViews)  
            .sort((a, b) => b[1] - a[1]);  
    }  
  
    /**  
     * Get most compared types  
     */  
    getMostComparedTypes() {  
        const comparisons: Record<string, number> = {};  
  
        this.events  
            .filter(e => e.name === 'comparison_created')  
            .forEach(e => {  
                const key = [e.data.type1, e.data.type2].sort().join('-');  
                comparisons[key] = (comparisons[key] || 0) + 1;  
            });  
  
        return Object.entries(comparisons)  
            .sort((a, b) => b[1] - a[1]);  
    }  
  
    /**  
     * Get feature usage statistics  
     */  
    getFeatureUsageStats() {  
        const features: Record<string, number> = {};  
  
        this.events  
            .filter(e => e.name === 'feature_used')  
            .forEach(e => {  
                const feature = e.data.featureName;  
                features[feature] = (features[feature] || 0) + 1;  
            });  
  
        return Object.entries(features)  
            .sort((a, b) => b[1] - a[1]);  
    }  
  
    /**  
     * Get error statistics  
     */  
    getErrorStatistics() {  
        const errors = {  
            total: 0,  
            byType: {} as Record<string, number>,  
            recentErrors: [] as any[]  
        };  
  
        this.events  
            .filter(e => e.name === 'error_occurred')  
            .forEach(e => {  
                errors.total++;  
                const type = e.data.errorType;  
                errors.byType[type] = (errors.byType[type] || 0) + 1;  
                errors.recentErrors.push({  
                    type,  
                    message: e.data.errorMessage,  
                    timestamp: e.timestamp  
                });  
            });  
  
        errors.recentErrors = errors.recentErrors.slice(-10);  
        return errors;  
    }  
}  
  
export const analyticsEngine = new AnalyticsEngine();
