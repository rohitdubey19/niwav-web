import { useEffect } from 'react'

// Must match the <title> in index.html.
const HOME_TITLE = 'Niwav — Technology That Builds Products'

/** Sets the browser title while a page is shown, for in-app navigation. */
export const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = title
    return () => {
      // Not the previous title: on a direct visit that is already this page's own.
      document.title = HOME_TITLE
    }
  }, [title])
}
