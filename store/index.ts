import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StoreState {
  selectedCategory: string;
  searchQuery: string;
  wishlist: string[];
  isNavOpen: boolean;
  theme: "light" | "dark";
}

const initialState: StoreState = {
  selectedCategory: "all",
  searchQuery: "",
  wishlist: [],
  isNavOpen: false,
  theme: "dark",
};

const storeSlice = createSlice({
  name: "inkhaus",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    toggleWishlist: (state, action: PayloadAction<string>) => {
      const idx = state.wishlist.indexOf(action.payload);
      if (idx === -1) {
        state.wishlist.push(action.payload);
      } else {
        state.wishlist.splice(idx, 1);
      }
    },
    setNavOpen: (state, action: PayloadAction<boolean>) => {
      state.isNavOpen = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
  },
});

export const { setCategory, setSearch, toggleWishlist, setNavOpen, toggleTheme } =
  storeSlice.actions;

export const store = configureStore({
  reducer: { inkhaus: storeSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
