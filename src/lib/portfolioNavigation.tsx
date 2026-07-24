export const PORTFOLIO_NAVIGATE_EVENT =
  "portfolio:navigate";

export const PORTFOLIO_STAGE_CHANGE_EVENT =
  "portfolio:stage-change";

export type PortfolioNavigateDetail = {
  id: string;
};

/*
 * Sidebar ya kisi bhi component se
 * direct kisi stage par jaane ke liye.
 */
export function navigateToPortfolioStage(
  id: string,
) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent<PortfolioNavigateDetail>(
      PORTFOLIO_NAVIGATE_EVENT,
      {
        detail: {
          id,
        },
      },
    ),
  );
}

/*
 * Current active stage ko Sidebar
 * aur baaki components tak broadcast karta hai.
 */
export function announcePortfolioStage(
  id: string,
) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent<PortfolioNavigateDetail>(
      PORTFOLIO_STAGE_CHANGE_EVENT,
      {
        detail: {
          id,
        },
      },
    ),
  );
}