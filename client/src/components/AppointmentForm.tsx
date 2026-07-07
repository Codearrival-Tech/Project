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

  const timeSlots = [
    { time: '10:00 AM', available: true },
    { time: '11:30 AM', available: true },
    { time: '1:00 PM', available: false },
    { time: '2:00 PM', available: true },
    { time: '4:30 PM', available: true },
    { time: '6:00 PM', available: false }
  ];

  const petTypes: PetType[] = ['Dog', 'Cat', 'Rabbit', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted Appointment Data:', formData);
    alert('Appointment requested successfully! We will confirm by SMS and email.');
  };

  return (
    <section id="appointment" className="w-full bg-[color:var(--bg)] py-16 transition-colors duration-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-12 space-y-3 text-center">
          <div className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">Book Now</span>
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">
            Book your pet's appointment
          </h2>

          <p className="text-sm font-medium text-[color:var(--muted)] sm:text-base">
            Takes less than two minutes — we'll confirm by SMS and email.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="theme-card space-y-6 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Pet Owner Name</label>
              <input
                type="text"
                placeholder="Your full name"
                required
                value={formData.ownerName}
                onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                className="theme-input w-full px-4 py-3.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Phone Number</label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                required
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="theme-input w-full px-4 py-3.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Email</label>
              <input
                type="email"
                placeholder="you@email.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="theme-input w-full px-4 py-3.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Pet Name</label>
              <input
                type="text"
                placeholder="Your pet's name"
                required
                value={formData.petName}
                onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                className="theme-input w-full px-4 py-3.5 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Pet Type</label>
            <div className="flex flex-wrap gap-2.5">
              {petTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, petType: type })}
                  className={`rounded-full border px-5 py-2 text-sm font-bold transition-all ${
                    formData.petType === type
                      ? 'border-[color:var(--primary)] bg-[color:var(--primary)] text-[color:var(--white)] shadow-sm'
                      : 'border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-light)] hover:bg-[color:var(--section)]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Breed</label>
              <input
                type="text"
                placeholder="e.g. Golden Retriever"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                className="theme-input w-full px-4 py-3.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Preferred Service</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="theme-input w-full cursor-pointer appearance-none px-4 py-3.5 text-sm"
                style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23a0aec0\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\' %3e%3c/polyline%3e%3c/svg%3e")', backgroundPosition: 'right 1rem center', backgroundSize: '1em', backgroundRepeat: 'no-repeat' }}
              >
                <option>Bath & Blow Dry</option>
                <option>Hair Styling & Trims</option>
                <option>Nail Trimming</option>
                <option>Spa Therapy</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Preferred Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="theme-input w-full cursor-pointer px-4 py-3.5 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">
              Preferred Time — <span className="font-normal italic">live slot availability</span>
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
                    className={`rounded-full border px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                      !slot.available
                        ? 'cursor-not-allowed border-[color:var(--border)] bg-[color:var(--section)] text-[color:var(--muted)] line-through'
                        : isSelected
                        ? 'border-[color:var(--primary)] bg-[color:var(--primary)] text-[color:var(--white)] shadow-sm'
                        : 'border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-light)] hover:bg-[color:var(--section)]'
                    }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wide text-[color:var(--muted)]">Additional Notes</label>
            <textarea
              rows={4}
              placeholder="Anything we should know about your pet?"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="theme-input w-full resize-none rounded-2xl px-4 py-3.5 text-sm"
            />
          </div>

          <div className="flex justify-center pt-4">
            <button type="submit" className="theme-button w-full min-w-[260px] px-10 py-4 text-center text-base font-black tracking-wide sm:w-auto">
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};