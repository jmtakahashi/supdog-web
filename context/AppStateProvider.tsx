import React, {
  useState,
  useEffect,
  createContext,
  PropsWithChildren,
} from "react";

// supabase
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

let supabase: any;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

const PupContext = createContext(null);

const PupProvider = ({ children }: PropsWithChildren) => {
  // initial state
  const INITIAL_STATE: object = {
    user: { email: null, token: null },
    pups: [],
    poops: [],
  };

  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    const getData = async () => {
      try {
      } catch (err) {}
    };

    getData();
  }, []);

  return (
    <PupContext.Provider value={[state, setState]}>
      {children}
    </PupContext.Provider>
  );
};

export { PupContext, PupProvider };
