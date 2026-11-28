/**
 * Client-side API caller for love response notifications
 */

export interface SubmitResponsePayload {
  response: "I Choose You Too" | "I Need More Time" | "I Want to Tell You Something";
  message?: string;
}

export interface SubmitResponseResult {
  success: boolean;
  configured?: boolean;
  message?: string;
  error?: string;
}

// Client-side guard against accidental rapid duplicate double-clicks
let lastSubmittedResponse = "";
let lastSubmittedTime = 0;

export async function submitLoveResponse(payload: SubmitResponsePayload): Promise<SubmitResponseResult> {
  const now = Date.now();
  if (lastSubmittedResponse === payload.response && now - lastSubmittedTime < 15000 && !payload.message) {
    return {
      success: true,
      configured: true,
      message: "Your heartfelt response was already received with love ❤️"
    };
  }

  try {
    const res = await fetch('/api/love-response', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (res.ok && data.success) {
      lastSubmittedResponse = payload.response;
      lastSubmittedTime = now;
      return {
        success: true,
        configured: data.configured !== false,
        message: data.message
      };
    } else {
      return {
        success: false,
        configured: data.configured,
        error: data.error || "Failed to deliver response. Please try again or reach out directly."
      };
    }
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Network error";
    return {
      success: false,
      error: `Could not connect to the response server (${errorMsg}). Please check your connection.`
    };
  }
}
