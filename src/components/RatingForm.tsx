import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { Star } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface RatingFormProps {
  professorName: string;
  onClose: () => void;
}

export function RatingForm({ professorName, onClose }: RatingFormProps) {
  const [overallRating, setOverallRating] = useState(5);
  const [difficulty, setDifficulty] = useState(5);
  const [gradingFairness, setGradingFairness] = useState(5);
  const [teachingQuality, setTeachingQuality] = useState(5);
  const [helpfulness, setHelpfulness] = useState(5);
  const [courseLoad, setCourseLoad] = useState(5);
  const [clarity, setClarity] = useState(5);
  const [wouldTakeAgain, setWouldTakeAgain] = useState(5);
  const [attendanceImportance, setAttendanceImportance] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    // In a real app, this would submit to a backend
    toast.success('Review submitted successfully! Thank you for helping other students.');
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Rate {professorName}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Overall Rating</Label>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{overallRating}/5</span>
              </div>
            </div>
            <Slider
              value={[overallRating]}
              onValueChange={(value) => setOverallRating(value[0])}
              max={5}
              step={0.5}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Difficulty Level</Label>
              <span className="text-sm text-gray-600">{difficulty}/10</span>
            </div>
            <Slider
              value={[difficulty]}
              onValueChange={(value) => setDifficulty(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-500">1 = Very Easy, 10 = Very Hard</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Grading Fairness</Label>
              <span className="text-sm text-gray-600">{gradingFairness}/10</span>
            </div>
            <Slider
              value={[gradingFairness]}
              onValueChange={(value) => setGradingFairness(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Teaching Quality</Label>
              <span className="text-sm text-gray-600">{teachingQuality}/10</span>
            </div>
            <Slider
              value={[teachingQuality]}
              onValueChange={(value) => setTeachingQuality(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Helpfulness</Label>
              <span className="text-sm text-gray-600">{helpfulness}/10</span>
            </div>
            <Slider
              value={[helpfulness]}
              onValueChange={(value) => setHelpfulness(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-500">Office hours, answering questions, etc.</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Course Load</Label>
              <span className="text-sm text-gray-600">{courseLoad}/10</span>
            </div>
            <Slider
              value={[courseLoad]}
              onValueChange={(value) => setCourseLoad(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-500">Amount of homework, projects, and studying</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Clarity</Label>
              <span className="text-sm text-gray-600">{clarity}/10</span>
            </div>
            <Slider
              value={[clarity]}
              onValueChange={(value) => setClarity(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-500">How clear are lectures and explanations?</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Would Take Again</Label>
              <span className="text-sm text-gray-600">{wouldTakeAgain}/10</span>
            </div>
            <Slider
              value={[wouldTakeAgain]}
              onValueChange={(value) => setWouldTakeAgain(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Attendance Importance</Label>
              <span className="text-sm text-gray-600">{attendanceImportance}/10</span>
            </div>
            <Slider
              value={[attendanceImportance]}
              onValueChange={(value) => setAttendanceImportance(value[0])}
              max={10}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-500">Is attendance mandatory/important?</p>
          </div>

          <div className="space-y-2">
            <Label>Your Review (Optional)</Label>
            <Textarea
              placeholder="Share your experience with this professor... What did you like? What could be improved? Any tips for future students?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Submit Review
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
