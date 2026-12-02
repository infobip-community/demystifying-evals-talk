export async function smsSent(output, context) {
  const msgId = context.vars.messageID;
  return checkMessageDeliveryReport(
    `${process.env.INFOBIP_BASE_URL}/sms/3/reports?messageId=${msgId}`,
    msgId,
  );
}

export async function viberSent(output, context) {
  const msgId = context.vars.messageID;
  return checkMessageDeliveryReport(
    `${process.env.INFOBIP_BASE_URL}/viber/2/reports?messageId=${msgId}`,
    msgId,
  );
}

async function checkMessageDeliveryReport(url, msgId) {
  console.log(`Fetching DLRs from ${url}`);
  let delay = 1_000; // 1s
  while (delay <= 120_000 /* 2 minutes */) {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `App ${process.env.INFOBIP_API_KEY}`,
        Accept: "application/json",
      },
    });
    if (!resp.ok) {
      throw new Error(
        `Infobip API request to ${url} failed, got ${resp.status}`,
      );
    }
    const dlrs = await resp.json();
    const fetchedCount = dlrs?.results?.length ?? 0;

    if (fetchedCount > 0) {
      return true;
    }

    await sleep(delay);
    delay *= 2;
  }

  console.log(
    `No delivery report found at ${url}, failing the assertion`,
  );
  return false;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
