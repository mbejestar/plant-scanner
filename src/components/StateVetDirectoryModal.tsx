import React, { useState } from 'react';
import { X, Phone, Building2, ShieldCheck, MapPin, Search } from 'lucide-react';
import { STATE_VET_CONTACTS, SA_PROVINCES } from '../data/saAgriData';
import { SouthAfricanProvince } from '../types';

interface StateVetDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProvince?: SouthAfricanProvince;
}

export const StateVetDirectoryModal: React.FC<StateVetDirectoryModalProps> = ({
  isOpen,
  onClose,
  selectedProvince = 'All South Africa',
}) => {
  const [filterProv, setFilterProv] = useState<string>(
    selectedProvince === 'All South Africa' ? 'All' : selectedProvince
  );
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredContacts = STATE_VET_CONTACTS.filter((item) => {
    const matchesProv = filterProv === 'All' || item.province === filterProv;
    const matchesSearch =
      item.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.directorate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProv && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-emerald-900 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
              <h2 className="text-base sm:text-lg font-bold">Official State Veterinary Directory</h2>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              DALRRD Directorate of Animal Health & Provincial State Vets (Act 35 of 1984)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-800 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 border-b border-stone-200 bg-stone-50 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by province, city, or directorate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
            />
          </div>
          <select
            value={filterProv}
            onChange={(e) => setFilterProv(e.target.value)}
            className="px-3 py-2 text-xs sm:text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            <option value="All">All Provinces (9)</option>
            {SA_PROVINCES.filter((p) => p !== 'All South Africa').map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Emergency Toll-Free Bar */}
        <div className="px-6 py-3 bg-red-50 border-b border-red-200 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-red-900 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
            <span>National Animal Disease Toll-Free Hotline:</span>
          </div>
          <a
            href="tel:0800029999"
            className="font-bold text-red-700 hover:text-red-900 flex items-center gap-1.5 underline underline-offset-2"
          >
            <Phone className="w-3.5 h-3.5" />
            0800 029 999
          </a>
        </div>

        {/* Directory List */}
        <div className="p-6 overflow-y-auto space-y-4 divide-y divide-stone-100 flex-1">
          {filteredContacts.map((contact) => (
            <div key={contact.province} className="pt-4 first:pt-0 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-emerald-800 tracking-wide uppercase">
                    {contact.province} Province
                  </span>
                  <h3 className="font-semibold text-stone-900 text-sm">{contact.directorate}</h3>
                </div>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  {contact.phone}
                </a>
              </div>

              <div className="flex items-start gap-1.5 text-xs text-stone-500">
                <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                <span>{contact.address}</span>
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="text-center py-8 text-stone-500 text-xs sm:text-sm">
              No state vet offices found matching your search. Call the National Hotline: 0800 029 999.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-between items-center text-xs text-stone-500">
          <span>Official mandate under Animal Diseases Act 35 of 1984</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
