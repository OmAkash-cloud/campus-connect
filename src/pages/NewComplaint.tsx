import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuthContext } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Loader2, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import type { Database } from '@/integrations/supabase/types';

type ComplaintCategory = Database['public']['Enums']['complaint_category'];

const categories: { value: ComplaintCategory; label: string; description: string }[] = [
  { value: 'water', label: 'Water Issue', description: 'Leakage, no water supply, drainage' },
  { value: 'electrical', label: 'Electrical', description: 'Power outage, faulty switches, lights' },
  { value: 'cleaning', label: 'Cleaning', description: 'Room cleaning, washroom, common areas' },
  { value: 'food', label: 'Food Related', description: 'Mess food quality, hygiene concerns' },
  { value: 'furniture', label: 'Furniture', description: 'Broken furniture, bed, table, chair' },
  { value: 'other', label: 'Other', description: 'Any other maintenance issue' },
];

export default function NewComplaint() {
  const navigate = useNavigate();
  const { user, profile } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    category: '' as ComplaintCategory | '',
    title: '',
    description: '',
    hostelBlock: profile?.hostel_block || '',
    roomNumber: profile?.room_number || '',
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 3) {
      toast.error('Maximum 3 images allowed');
      return;
    }
    setImages(prev => [...prev, ...files]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !formData.category) return;

    setLoading(true);

    try {
      // Create the complaint
      const { data: complaint, error: complaintError } = await supabase
        .from('maintenance_complaints')
        .insert({
          user_id: user.id,
          category: formData.category,
          title: formData.title,
          description: formData.description,
          hostel_block: formData.hostelBlock,
          room_number: formData.roomNumber,
        })
        .select()
        .single();

      if (complaintError) throw complaintError;

      // Upload images if any
      for (const image of images) {
        const fileExt = image.name.split('.').pop();
        const fileName = `${user.id}/${complaint.id}/${Date.now()}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('complaint-images')
          .upload(fileName, image);

        if (uploadError) {
          console.error('Image upload error:', uploadError);
          continue;
        }

        const { data: { publicUrl } } = supabase.storage
          .from('complaint-images')
          .getPublicUrl(fileName);

        await supabase
          .from('complaint_images')
          .insert({
            complaint_id: complaint.id,
            image_url: publicUrl,
          });
      }

      toast.success('Complaint submitted successfully!');
      navigate('/maintenance');
    } catch (error: any) {
      console.error('Error submitting complaint:', error);
      toast.error(error.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">New Maintenance Request</h1>
            <p className="text-muted-foreground">Report an issue in your hostel</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Issue Details</CardTitle>
              <CardDescription>Provide as much detail as possible for faster resolution</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: ComplaintCategory) => setFormData(prev => ({ ...prev, category: value }))}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select issue category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <div>
                          <div className="font-medium">{cat.label}</div>
                          <div className="text-xs text-muted-foreground">{cat.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  placeholder="Brief description of the issue"
                  value={formData.title}
                  onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about the issue..."
                  rows={4}
                  value={formData.description}
                  onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  required
                />
              </div>

              {/* Location */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hostelBlock">Hostel Block *</Label>
                  <Input
                    id="hostelBlock"
                    placeholder="e.g., Block A"
                    value={formData.hostelBlock}
                    onChange={e => setFormData(prev => ({ ...prev, hostelBlock: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roomNumber">Room Number *</Label>
                  <Input
                    id="roomNumber"
                    placeholder="e.g., 101"
                    value={formData.roomNumber}
                    onChange={e => setFormData(prev => ({ ...prev, roomNumber: e.target.value }))}
                    required
                  />
                </div>
              </div>

              {/* Images */}
              <div className="space-y-2">
                <Label>Photos (Optional)</Label>
                <p className="text-sm text-muted-foreground">Upload up to 3 images to help describe the issue</p>
                
                <div className="flex flex-wrap gap-3 mt-2">
                  {images.map((image, index) => (
                    <div key={index} className="relative w-24 h-24 rounded-lg overflow-hidden border border-border">
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 p-1 bg-background/80 rounded-full hover:bg-background"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  
                  {images.length < 3 && (
                    <label className="w-24 h-24 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">
                      <Upload className="h-5 w-5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground mt-1">Add</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={loading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading || !formData.category}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </DashboardLayout>
  );
}