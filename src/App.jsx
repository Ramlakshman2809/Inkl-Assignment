/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getFilteredRowModel,
} from "@tanstack/react-table";

const TAXES_API = "https://685013d7e7c42cfd17974a33.mockapi.io/taxes";
const COUNTRIES_API = "https://685013d7e7c42cfd17974a33.mockapi.io/countries";

function EditIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-blue-600 hover:text-blue-700"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-400"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

function EditModal({ row, countries, onClose, onSave, isLoading }) {
  const [name, setName] = useState(row.name || "");
  const [selectedCountry, setSelectedCountry] = useState(row.country || "");
  const [gender, setGender] = useState(row.gender || "");
  const [requestDate, setRequestDate] = useState(row.requestDate || "");

  const handleSave = () => {
    const updatedData = {
      ...row,
      name: name.trim(),
      country: selectedCountry,
      gender: gender,
      requestDate: requestDate,
    };
    onSave(updatedData);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Edit Record</h2>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              disabled={isLoading}
            >
              <option value="">Select a country</option>
              {countries.map((c) => (
                <option key={c.id} value={c.country || c.name}>
                  {c.country || c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              disabled={isLoading}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Request Date
            </label>
            <input
              type="date"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={requestDate}
              onChange={(e) => setRequestDate(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className="px-5 py-2.5 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            onClick={handleSave}
            disabled={isLoading || !name.trim() || !selectedCountry}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Saving...
              </>
            ) : (
              "Save"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState([]);
  const [countries, setCountries] = useState([]);
  const [editingRow, setEditingRow] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [countryFilter, setCountryFilter] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [taxesResponse, countriesResponse] = await Promise.all([
          fetch(TAXES_API),
          fetch(COUNTRIES_API),
        ]);

        if (!taxesResponse.ok || !countriesResponse.ok) {
          throw new Error("Failed to fetch data");
        }

        const [taxesData, countriesData] = await Promise.all([
          taxesResponse.json(),
          countriesResponse.json(),
        ]);

        const enhancedData = taxesData.map((item, index) => ({
          ...item,
          gender: item.gender || ["Male", "Female"][index % 2],
          requestDate: item.requestDate || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        }));

        setData(enhancedData);
        setCountries(countriesData);
      } catch (err) {
        setError(err.message || "An error occurred while fetching data");
        console.error("Error fetching data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const uniqueCountries = useMemo(() => {
    const countrySet = new Set(data.map(item => item.country).filter(Boolean));
    return Array.from(countrySet).sort();
  }, [data]);

  const filteredCountries = useMemo(() => {
    if (!searchQuery) return uniqueCountries;
    return uniqueCountries.filter(country =>
      country.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [uniqueCountries, searchQuery]);

  const columns = useMemo(
    () => [
      {
        header: "Name",
        accessorKey: "name",
        cell: ({ getValue }) => (
          <span className="text-gray-900 font-medium">{getValue() || "-"}</span>
        ),
      },
      {
        header: () => (
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Country</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFilterOpen(!isFilterOpen);
                }}
                className={`p-1.5 rounded-md transition-all duration-200 ${
                  countryFilter 
                    ? "bg-violet-100 text-violet-600 hover:bg-violet-200" 
                    : "hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                }`}
              >
                <FilterIcon />
                {countryFilter && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-violet-500 rounded-full"></span>
                )}
              </button>
            </div>
          </div>
        ),
        accessorKey: "country",
        cell: ({ getValue }) => (
          <span className="text-gray-700">{getValue() || "-"}</span>
        ),
      },
      {
        header: "Gender",
        accessorKey: "gender",
        cell: ({ getValue, row }) => {
          const gender = getValue();
          const genderColor = {
            male: "bg-red-100 text-red-800",
            Male: "bg-red-100 text-red-800",
            female: "bg-blue-100 text-blue-800",
            Female: "bg-blue-100 text-blue-800",
            other: "bg-gray-100 text-gray-800"
          }[gender] || "bg-gray-100 text-gray-800";
          
          return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${genderColor}`}>
              {gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : "-"}
            </span>
          );
        },
      },
      {
        header: "Request Date",
        accessorKey: "requestDate",
        cell: ({ getValue }) => {
          const date = getValue();
          return date ? (
            <span className="text-gray-700">{new Date(date).toLocaleDateString()}</span>
          ) : (
            <span className="text-gray-400">-</span>
          );
        },
      },
      {
        header: "Actions",
        id: "actions",
        cell: ({ row }) => (
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setEditingRow(row.original)}
            aria-label="Edit row"
            title="Edit"
          >
            <EditIcon />
          </button>
        ),
        enableSorting: false,
      },
    ],
    [countryFilter, isFilterOpen]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter: countryFilter,
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: setCountryFilter,
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isFilterOpen && !event.target.closest('.country-filter-dropdown')) {
        setIsFilterOpen(false);
        setSearchQuery("");
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isFilterOpen]);

  async function handleSave(updatedRow) {
    try {
      setIsSaving(true);
      setError(null);

      const response = await fetch(`${TAXES_API}/${updatedRow.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedRow),
      });

      if (!response.ok) {
        throw new Error("Failed to update record");
      }

      const updatedData = await response.json();

      setData((prev) =>
        prev.map((row) => (row.id === updatedRow.id ? updatedData : row))
      );
      setEditingRow(null);
    } catch (err) {
      setError(err.message || "Failed to save changes");
      console.error("Error saving data:", err);
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading tax data...</p>
          <p className="text-sm text-gray-400 mt-1">Please wait a moment</p>
        </div>
      </div>
    );
  }

  if (error && data.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
        <div className="text-center max-w-md bg-white rounded-2xl shadow-lg p-8 transform transition-all hover:shadow-xl">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 bg-red-100 rounded-full animate-ping"></div>
            <svg
              className="relative h-20 w-20 text-red-500 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.218 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Connection Error</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-violet-600 to-violet-700 text-white font-medium rounded-xl hover:from-violet-700 hover:to-violet-800 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Tax Records</h1>
              <p className="text-gray-600">Manage and filter tax records efficiently</p>
            </div>
            {countryFilter && (
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-50 to-violet-100 rounded-xl border border-violet-200">
                <span className="text-sm text-violet-700 font-medium">Filtered by:</span>
                <span className="text-sm text-violet-900 font-semibold">{countryFilter}</span>
                <button
                  onClick={() => setCountryFilter("")}
                  className="ml-2 p-1 hover:bg-violet-200 rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm font-medium text-gray-700">Male</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm font-medium text-gray-700">Female</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                <span className="text-sm font-medium text-gray-700">Other</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            </div>
          )}
        </div>

        {isFilterOpen && (
          <div className="country-filter-dropdown absolute z-50 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in slide-in-from-top-2 duration-200" style={{ left: '50%', transform: 'translateX(-50%)' }}>
            <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Filter by Country</h3>
                {countryFilter && (
                  <button
                    onClick={() => {
                      setCountryFilter("");
                      setSearchQuery("");
                    }}
                    className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search countries..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
            
            <div className="max-h-64 overflow-y-auto">
              <div className="py-2">
                <button
                  onClick={() => {
                    setCountryFilter("");
                    setSearchQuery("");
                    setIsFilterOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-all duration-150 ${
                    !countryFilter 
                      ? "bg-violet-50 text-violet-600 font-medium" 
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>All Countries</span>
                    {!countryFilter && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
                
                {filteredCountries.map((country) => (
                  <button
                    key={country}
                    onClick={() => {
                      setCountryFilter(country);
                      setSearchQuery("");
                      setIsFilterOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-all duration-150 hover:bg-gray-50 ${
                      countryFilter === country 
                        ? "bg-violet-50 text-violet-600 font-medium" 
                        : "text-gray-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{country}</span>
                      {countryFilter === country && (
                        <svg className="w-4 h-4 text-violet-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
                
                {filteredCountries.length === 0 && (
                  <div className="px-4 py-8 text-center text-gray-500">
                    <svg className="w-12 h-12 mx-auto text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p>No countries found</p>
                    <p className="text-xs mt-1">Try a different search</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="border-t border-gray-100 bg-gray-50 p-3">
              <div className="text-xs text-gray-500 text-center">
                {filteredCountries.length} of {uniqueCountries.length} countries
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl relative">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="country-filter-dropdown">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-8 py-6 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider relative"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="px-8 py-16 text-center"
                    >
                      <div className="max-w-md mx-auto">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No records found</h3>
                        <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
                        {countryFilter && (
                          <button
                            onClick={() => setCountryFilter("")}
                            className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-violet-700 text-white font-medium rounded-lg hover:from-violet-700 hover:to-violet-800 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                          >
                            Clear Filters
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-200 group"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="px-8 py-5 whitespace-nowrap group-hover:bg-transparent">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          <div className="border-t border-gray-100 bg-linear-to-r from-gray-50 to-white px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{table.getRowModel().rows.length}</span> of{" "}
                <span className="font-semibold text-gray-900">{data.length}</span> records
              </div>
              <div className="flex items-center gap-2">
                {countryFilter && (
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-violet-50 to-violet-100 text-violet-700 border border-violet-200">
                    Filtered by: {countryFilter}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {editingRow && (
          <EditModal
            row={editingRow}
            countries={countries}
            onClose={() => setEditingRow(null)}
            onSave={handleSave}
            isLoading={isSaving}
          />
        )}
      </div>
    </div>
  );
}