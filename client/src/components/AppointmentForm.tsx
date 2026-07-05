import React, { useState } from 'react';

type PetType = 'Dog' | 'Cat' | 'Rabbit' | 'Other';

interface FormData {
  ownerName: string;
  phoneNumber: string;
  email: string;
  petName: string;
  petType: PetType;
  breed: string;
  service: string;
  date: string;
  timeSlot: string;
  notes: string;
}

export const AppointmentForm: React.FC = () => {
  // 1. Core State Handlers
  const [formData, setFormData] = useState<FormData>({
    ownerName: '',
    phoneNumber: '',
    email: '',
    petName: '',
    petType: 'Dog',
    breed: '',
    service: 'Bath & Blow Dry',
    date: '',
    timeSlot: '10:00 AM',
    notes: ''
  });

  // 2. Static Timeslot Reference Matrix
  const timeSlots = [
    { time: '10:00 AM', available: true },
    { time: '11:30 AM', available: true },
    { time: '1:00 PM', available: false }, // Sold out / Line through
    { time: '2:00 PM', available: true },
    { time: '4:30 PM', available: true },
    { time: '6:00 PM', available: false }  // Sold out / Line through
  ];

  const petTypes: PetType[] = ['Dog', 'Cat', 'Rabbit', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted Appointment Data:', formData);
    alert('Appointment requested successfully! We will confirm by SMS and email.');
  };

  return (
    <section id="appointment" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Ribbon Typography */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              Book Now
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 dark:text-white tracking-tight">
            Book your pet's appointment
          </h2>
          
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base font-medium">
            Takes less than two minutes — we'll confirm by SMS and email.
          </p>
        </div>

        {/* Master Form Card Sheet container */}
        <form 
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[32px] p-6 sm:p-10 shadow-md space-y-6"
        >
          
          {/* Row 1: Owner Info Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Pet Owner Name</label>
              <input 
                type="text"
                placeholder="Your full name"
                required
                value={formData.ownerName}
                onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Phone Number</label>
              <input 
                type="tel"
                placeholder="+91 98765 43210"
                required
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors"
              />
            </div>
          </div>

          {/* Row 2: Secondary Metadata Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Email</label>
              <input 
                type="email"
                placeholder="you@email.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Pet Name</label>
              <input 
                type="text"
                placeholder="Your pet's name"
                required
                value={formData.petName}
                onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors"
              />
            </div>
          </div>

          {/* Row 3: Filter Selectors Options */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Pet Type</label>
            <div className="flex flex-wrap gap-2.5">
              {petTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, petType: type })}
                  className={`px-5 py-2 rounded-full font-bold text-sm border transition-all ${
                    formData.petType === type
                      ? 'bg-[#f3a061] text-white border-[#f3a061] shadow-sm'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Row 4: Specific Context Specs Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Breed</label>
              <input 
                type="text"
                placeholder="e.g. Golden Retriever"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Preferred Service</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors cursor-pointer appearance-none"
                style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23a0aec0\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundPosition: 'right 1rem center', backgroundSize: '1em', backgroundRepeat: 'no-repeat' }}
              >
                <option>Bath & Blow Dry</option>
                <option>Hair Styling & Trims</option>
                <option>Nail Trimming</option>
                <option>Spa Therapy</option>
              </select>
            </div>
          </div>

          {/* Row 5: Date Target Picking Element */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Preferred Date</label>
              <input 
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors cursor-pointer"
              />
            </div>
          </div>

          {/* Row 6: Time Slot Matrix Display Row */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">
              Preferred Time — <span className="italic font-normal">live slot availability</span>
            </label>
            <div className="flex flex-wrap gap-2.5">
              {timeSlots.map((slot) => {
                const isSelected = formData.timeSlot === slot.time;
                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setFormData({ ...formData, timeSlot: slot.time })}
                    className={`px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm border transition-all ${
                      !slot.available
                        ? 'bg-orange-50/50 dark:bg-gray-800/30 text-gray-300 dark:text-gray-600 border-gray-100 dark:border-gray-800 line-through cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#f3a061] text-white border-[#f3a061] shadow-sm'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 7: Textarea block */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide block">Additional Notes</label>
            <textarea 
              rows={4}
              placeholder="Anything we should know about your pet?"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-sm outline-none focus:border-[#f3a061] transition-colors resize-none"
            />
          </div>

          {/* Form Actions Footer Grid Container */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              className="w-full sm:w-auto min-w-[260px] bg-[#f3a061] hover:bg-[#e28f52] text-white font-black py-4 px-10 rounded-2xl shadow-lg shadow-orange-100 dark:shadow-none transition-all transform active:scale-[0.98] text-center text-base tracking-wide"
            >
              Book Appointment
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};