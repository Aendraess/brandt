import { useState, useEffect, useRef } from "react";
import SearchInput from "../components/SearchInput";
import { vehicles } from "../vehicles";

interface SelectedTask extends Record<string, any> {
  id: string;
  category: string;
  jobLabel: string;
  description: string;
  comment: string;
  vehicleRegistration: string;
  timestamp: number;
}

export default function Home() {
  const [value, setValue] = useState("ABC123");
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const [displayVehicle, setDisplayVehicle] = useState<
    (typeof vehicles)[keyof typeof vehicles] | null
  >(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const [selectedOption, setSelectedOption] = useState<{
    category: string;
    option: JobOption;
  } | null>(null);

  const handleSearch = () => {
    const el = document.getElementById("job-selection");
    if (el) {
      const headerHeight = 88; // Match the header padding-top
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    // Add your search logic here
  };

  // Get the vehicle data if the value matches a key
  const vehicle =
    value.length === 6
      ? vehicles[value.toUpperCase() as keyof typeof vehicles]
      : null;

  useEffect(() => {
    if (selectedOption) {
      const el = document.getElementById("selected-option");
      if (el) {
        const headerHeight = 88; // Match the header padding-top
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  }, [selectedOption]);
  // Handle visibility and animation states
  useEffect(() => {
    if (vehicle) {
      // New vehicle - show it
      setIsAnimatingOut(false);
      setDisplayVehicle(vehicle);
      setIsVisible(true);
    } else if (isVisible && displayVehicle) {
      // Vehicle removed - animate out
      setIsAnimatingOut(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setIsAnimatingOut(false);
        setDisplayVehicle(null);
      }, 500); // Match animation duration
      return () => clearTimeout(timer);
    }
  }, [vehicle, isVisible, displayVehicle]);

  // Set explicit dimensions on the SVG after it renders
  useEffect(() => {
    if (svgContainerRef.current && displayVehicle) {
      const figure = svgContainerRef.current.querySelector("figure");
      const svg = svgContainerRef.current.querySelector("svg");

      if (figure) {
        figure.style.display = "block";
        figure.style.width = "100%";
        figure.style.maxWidth = "600px";
        figure.style.margin = "0 auto";
      }

      if (svg) {
        svg.style.display = "block";
        svg.style.width = "100%";
        svg.style.height = "auto";
        svg.style.maxWidth = "600px";
        // Ensure SVG has explicit width/height if missing
        if (!svg.getAttribute("width") && !svg.getAttribute("height")) {
          const viewBox = svg.getAttribute("viewBox");
          if (viewBox) {
            const [, , width, height] = viewBox.split(" ").map(Number);
            if (width && height) {
              svg.setAttribute("width", width.toString());
              svg.setAttribute("height", height.toString());
            }
          }
        }
      }
    }
  }, [displayVehicle, value]);

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-16 text-center min-h-dvh">
        <h1 className="text-5xl font-bold text-gray-900 mb-6 font-family-moneta w-full text-center">
          Boka tid
        </h1>
        <p className="text-2xl font-family-moneta text-gray-900 mb-6">
          Ange registreringsnummer
        </p>
        <div id="content" className="flex flex-col items-center justify-center">
          <SearchInput
            value={value}
            setValue={setValue}
            placeholder="ABC 123"
            defaultValue="ABC123"
            onSearch={handleSearch}
          />
          {isVisible && (
            <div
              className={`mt-8 w-full ${
                isAnimatingOut ? "animate-fade-out-down" : "animate-fade-in-up"
              }`}
            >
              <div
                ref={svgContainerRef}
                className="flex justify-center items-center w-full"
                dangerouslySetInnerHTML={{ __html: displayVehicle?.svg || "" }}
              />
              {displayVehicle?.brand && (
                <div
                  className={`mt-4 ${
                    isAnimatingOut
                      ? "animate-fade-out-down-delay"
                      : "animate-fade-in-up-delay"
                  }`}
                >
                  <p className="text-lg font-semibold">
                    {displayVehicle.brand} {displayVehicle.model}
                  </p>
                  <p className="text-sm text-gray">
                    {displayVehicle.year} - {displayVehicle.color}
                  </p>
                  <p className="text-sm text-gray">
                    Senaste service: {displayVehicle.lastServiceDate}
                  </p>
                  <p className="text-sm text-gray">
                    Besiktigas senast: {displayVehicle.nextInspection}
                  </p>
                </div>
              )}
            </div>
          )}
          {displayVehicle && (
            <JobSelection
              vehicle={displayVehicle}
              vehicleRegistration={value}
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
              onTaskSelect={() => {
                document
                  .getElementById("selected-option")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          )}
          {selectedOption && (
            <div
              className="mt-8 w-full border-top border-gray pt-8 h-dvh"
              id="selected-option"
            >
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedOption.option.label}
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                  {selectedOption.option.description}
                </p>

                {selectedOption.option.materials &&
                  selectedOption.option.materials.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">
                        Material
                      </h3>
                      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="w-full">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                                Material
                              </th>
                              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">
                                Antal
                              </th>
                              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                                Pris/st
                              </th>
                              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                                Totalt
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {selectedOption.option.materials.map(
                              (material, index) => {
                                const materialTotal =
                                  material.quantity * material.price;
                                return (
                                  <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-sm text-gray-900">
                                      {material.name}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-center text-gray-600">
                                      {material.quantity} st
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-600">
                                      {material.price.toLocaleString("sv-SE")}{" "}
                                      kr
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900">
                                      {materialTotal.toLocaleString("sv-SE")} kr
                                    </td>
                                  </tr>
                                );
                              }
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                <div className="bg-blue/10 rounded-lg p-6 border border-blue/20">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedOption.option.time && (
                      <div>
                        <p className="text-sm font-semibold text-gray-600 mb-1">
                          Total tid
                        </p>
                        <p className="text-lg font-bold text-gray-900">
                          {selectedOption.option.time}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-gray-600 mb-1">
                        Total kostnad
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {selectedOption.option.materials &&
                        selectedOption.option.materials.length > 0
                          ? selectedOption.option.materials
                              .reduce(
                                (sum, material) =>
                                  sum + material.quantity * material.price,
                                0
                              )
                              .toLocaleString("sv-SE") + " kr"
                          : selectedOption.option.price || "Kontakta verkstad"}
                      </p>
                      <div className="flex items-end justify-end">
                        <button className="bg-blue text-white px-4 py-2 rounded-md">
                          Boka tid
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function JobSelection({
  vehicleRegistration,
  selectedOption,
  setSelectedOption,
  onTaskSelect,
}: {
  vehicle: (typeof vehicles)[keyof typeof vehicles];
  vehicleRegistration: string;
  selectedOption: {
    category: string;
    option: JobOption;
  } | null;
  setSelectedOption: (
    option: {
      category: string;
      option: JobOption;
    } | null
  ) => void;
  onTaskSelect: (task: SelectedTask) => void;
}) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const jobOptions = {
    Service: [
      {
        label: "Service",
        description: "Enligt tillverkarens rekommendationer",
        time: "60 min",
        price: "500 - 2000 kr",
        materials: [],
      },
      {
        label: "Oljebyte",
        description: "Oljebyte och filterbyte",
        time: "30 min",
        price: "600 kr",
        materials: [
          { name: "Olja", quantity: 4, price: 200 },
          { name: "Filter", quantity: 1, price: 100 },
        ],
      },
    ],
    Däckbyte: [
      {
        label: "Vinterdäck",
        description: "Montering av vinterdäck",
        time: "60 min",
        price: "600 kr",
        materials: [],
      },
      {
        label: "Sommardäck",
        description: "Montering av somrardäck",
        time: "60 min",
        price: "600 kr",
        materials: [],
      },
      {
        label: "Däckförvaring",
        description: "Förvaring av däck under säsong",
        time: "60 min",
        price: "200 kr",
        materials: [],
      },
    ],
    Felsökning: [
      {
        label: "Motorproblem",
        description: "Diagnostik av motorrelaterade problem",
        time: "30 min",
        price: "600 kr",
        materials: [],
      },
      {
        label: "Elektriska fel",
        description: "Felsökning av elektriska system",
        time: "30 min",
        price: "1200 - 5000 kr",
        materials: [],
      },
      {
        label: "Varninglampor",
        description: "Läsning och åtgärd av varninglampor",
        time: "15 min",
        price: "300 kr",
        materials: [],
      },
    ],
    Bromsar: [
      {
        label: "Bromsar fram",
        description: "Byte av bromsbelägg och skivor",
        time: "80 min",
        price: "1000 - 5000 kr",
        materials: [
          { name: "Bromsskiva", quantity: 2, price: 1000 },
          { name: "Bromsbelägg", quantity: 1, price: 800 },
          { name: "Bromsrör", quantity: 1, price: 180 },
        ],
      },
      {
        label: "Bromsar bak",
        description: "Byte av bromsbelägg och skivor",
        time: "80 min",
        price: "1000 - 5000 kr",
        materials: [
          { name: "Bromsskiva", quantity: 2, price: 600 },
          { name: "Bromsbelägg", quantity: 1, price: 400 },
          { name: "Bromsrör", quantity: 1, price: 180 },
        ],
      },
      {
        label: "Bromsvätska",
        description: "Byte av bromsvätska",
        time: "40 min",
        price: "740 kr",
        materials: [{ name: "Bromsvätska", quantity: 1, price: 140 }],
      },
      {
        label: "Bromskontroll",
        description: "Kontroll och justering av bromsar",
        materials: [],
        time: "35 min",
        price: "600 kr",
      },
    ],
  };

  return (
    <div id="job-selection" className="w-full mt-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900" id="job-selection">
        Välj tjänst
      </h2>
      <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-4">
        <JobItem
          title="Service"
          isExpanded={expandedItem === "Service"}
          onToggle={() => {
            setExpandedItem(expandedItem === "Service" ? null : "Service");
          }}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          options={jobOptions.Service as JobOption[]}
          onOptionSelect={(category, option, comment) => {
            onTaskSelect({
              id: `${Date.now()}-${Math.random()}`,
              category,
              jobLabel: option.label,
              description: option.description,
              comment: comment || "",
              vehicleRegistration: vehicleRegistration,
              timestamp: Date.now(),
            });
          }}
        />
        <JobItem
          title="Däckbyte"
          isExpanded={expandedItem === "Däckbyte"}
          onToggle={() =>
            setExpandedItem(expandedItem === "Däckbyte" ? null : "Däckbyte")
          }
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          options={jobOptions.Däckbyte as JobOption[]}
          onOptionSelect={(category, option, comment) => {
            onTaskSelect({
              id: `${Date.now()}-${Math.random()}`,
              category,
              jobLabel: option.label,
              description: option.description,
              comment: comment || "",
              vehicleRegistration: vehicleRegistration,
              timestamp: Date.now(),
            });
          }}
        />
        <JobItem
          title="Felsökning"
          isExpanded={expandedItem === "Felsökning"}
          onToggle={() =>
            setExpandedItem(expandedItem === "Felsökning" ? null : "Felsökning")
          }
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          options={jobOptions.Felsökning as JobOption[]}
          onOptionSelect={(category, option, comment) => {
            onTaskSelect({
              id: `${Date.now()}-${Math.random()}`,
              category,
              jobLabel: option.label,
              description: option.description,
              comment: comment || "",
              vehicleRegistration: vehicleRegistration,
              timestamp: Date.now(),
            });
          }}
        />
        <JobItem
          title="Bromsar"
          isExpanded={expandedItem === "Bromsar"}
          onToggle={() =>
            setExpandedItem(expandedItem === "Bromsar" ? null : "Bromsar")
          }
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          options={jobOptions.Bromsar as JobOption[]}
          onOptionSelect={(category, option, comment) => {
            onTaskSelect({
              id: `${Date.now()}-${Math.random()}`,
              category,
              jobLabel: option.label,
              description: option.description,
              comment: comment || "",
              vehicleRegistration: vehicleRegistration,
              timestamp: Date.now(),
            });
          }}
        />
      </div>
    </div>
  );
}

interface JobOption {
  label: string;
  description: string;
  time?: string;
  price?: string;
  materials?: { name: string; quantity: number; price: number }[];
}

function JobItem({
  title,
  isExpanded,
  onToggle,
  options,
  setSelectedOption,
}: {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  selectedOption: {
    category: string;
    option: JobOption;
  } | null;
  setSelectedOption: (
    option: {
      category: string;
      option: JobOption;
    } | null
  ) => void;
  options: JobOption[];
  onOptionSelect: (
    category: string,
    option: JobOption,
    comment: string
  ) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      if (isExpanded) {
        // Set to scrollHeight when expanding
        setMaxHeight(contentRef.current.scrollHeight);
      } else {
        // Set to 0 when collapsing
        setMaxHeight(0);
      }
    }
  }, [isExpanded, options]);

  return (
    <div
      className={`job-item-container bg-white rounded-xl shadow-md border-2 transition-all duration-300 ease-in-out overflow-hidden select-none cursor-pointer ${
        isExpanded
          ? "border-blue shadow-xl scale-[1.02]"
          : "border-gray-200 hover:border-blue hover:shadow-lg"
      }`}
      id={`${title.toLowerCase()}-job-item`}
      onClick={onToggle}
    >
      <div className="p-6 flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <div
          className={`transform transition-transform duration-300 ease-in-out ${
            isExpanded ? "rotate-180" : "rotate-0"
          }`}
        >
          <svg
            className="w-6 h-6 text-blue"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
      <div
        ref={contentRef}
        className="job-item-content"
        style={{
          maxHeight: `${maxHeight}px`,
          transition:
            "max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-in-out 0.1s",
          opacity: isExpanded ? 1 : 0,
          overflow: "hidden",
        }}
      >
        <div className="px-6 pb-6 space-y-3">
          {options.map((option, index) => (
            <div key={index}>
              <div
                className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-green/10 hover:border-green transition-all duration-200 cursor-pointer transform hover:scale-[1.02]"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedOption({ category: title, option });
                }}
              >
                <h4 className="font-semibold text-gray-900 mb-1">
                  {option.label}
                </h4>
                <p className="text-sm text-gray-600">{option.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
