import { useState } from 'react';
import { Button } from '../ui/Button';
import { AnalyticsPanel } from './AnalyticsPanel';

/** 首页访问统计，不要求解锁。 */
export function HomeTeacherBar() {
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        type="button"
        className="px-0 py-0 text-[0.8em] font-medium text-text-secondary/70 hover:bg-transparent hover:text-text-primary"
        onClick={() => setShowStats(true)}
      >
        访问统计
      </Button>
      {showStats && <AnalyticsPanel onClose={() => setShowStats(false)} />}
    </div>
  );
}
