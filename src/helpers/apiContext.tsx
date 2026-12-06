"use client";
import {
  useEffect,
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";
import axios from "axios";
import { BASE_URL } from "@/util/api";

// Define the context type
interface ApiContextType {
  basic_details: any;
  openDropdown: any;
  toggleDropdown: any;
  // fetchBasicDetails: (queryParam: string) => Promise<any>;
}

// Create the context
const ApiContext = createContext<ApiContextType | undefined>(undefined);

export const ApiProvider = ({
  children,
  initialBasicDetails = null,
}: {
  children: React.ReactNode;
  initialBasicDetails?: any;
}) => {
  const [basic_details, setBasicDetails] = useState<any>(initialBasicDetails);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasFetchedFallback = useRef(false);


  // Function to toggle dropdown state without triggering redundant context updates
  const toggleDropdown = useCallback((menu: string) => {
    setOpenDropdown((prev) => {
      if (!menu) return prev === null ? prev : null;
      return prev === menu ? null : menu;
    });
  }, []);

  // const fetchBasicDetails = async (queryParam: string) => {
  //   if (!queryParam) return null; // Prevent unnecessary API calls
  
  //   try {
  //     const response = await axios.get(`${BASE_URL}basic-details/`, {
  //       params: { query: queryParam },
  //     });
  //     return response.data;
  //   } catch (error: any) {
  //     console.error("Error fetching basic details:", error.message);
  //     return null;
  //   }
  // };
  
  const fetchBasicData = useCallback(async () => {
    if (basic_details || hasFetchedFallback.current) return;

    hasFetchedFallback.current = true;
  
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}basic-details/`);
      setBasicDetails(response.data);
    } catch (error: any) {
      console.error("Error fetching basic details:", error.message);
      setError(error.message);
      hasFetchedFallback.current = false;
    } finally {
      setLoading(false);
    }
  }, [basic_details]);
  
  useEffect(() => {
    if (initialBasicDetails) {
      setBasicDetails(initialBasicDetails);
      hasFetchedFallback.current = false;
    }
  }, [initialBasicDetails]);

  useEffect(() => {
    if (basic_details) return;
    void fetchBasicData();
  }, [basic_details, fetchBasicData]);


  const contextValue = useMemo(
    () => ({ basic_details, openDropdown, toggleDropdown }),
    [basic_details, openDropdown, toggleDropdown]
  );

  return (
    <ApiContext.Provider value={contextValue}>
      {children}
    </ApiContext.Provider>
  );
};

// Custom hook to use ApiContext
export const Useapi = () => {
  const context = useContext(ApiContext);
  if (!context) {
    throw new Error("Useapi must be used within an ApiProvider");
  }
  return context;
};
