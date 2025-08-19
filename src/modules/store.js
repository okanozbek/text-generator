import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import textGeneratorSlice, { fetchText, setParagraph, setType } from '../redux/textGeneratorSlices';

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  matcher: isAnyOf(setParagraph, setType),
  effect: async (action, listenerApi) => {
    listenerApi.cancelActiveListeners();

    await listenerApi.delay(500);

    const state = listenerApi.getState();
    const { paragraph, type } = state.textGenerator;

    const safeParagraph = Number.isFinite(paragraph) && paragraph > 0 ? paragraph : 1;
    const safeType = type === 'html' ? 'html' : 'text';

    listenerApi.dispatch(fetchText({ paragraph: safeParagraph, type: safeType }));
  },
});

export const store = configureStore({
  reducer: {
    textGenerator: textGeneratorSlice,
  },
  middleware: (getDefault) =>
    getDefault().prepend(listenerMiddleware.middleware),
});