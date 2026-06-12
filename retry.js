// retry.js
/**
 * Retry an async function multiple times
 * @param {Function} apiFunction - Async function to execute
 * @param {number} retries - Number of retry attempts
 * @returns {Promise<any>}
 */
async function retry(apiFunction, retries = 3) {
    let lastError;
    for (let i = 1; i <= retries; i++) {
        try {
            addLog(`Attempt ${i}...`);
            const result = await apiFunction();
            addLog(`Success on Attempt ${i}`);
            return result;
        }

        catch (error) {
            lastError = error;
            addLog(`Attempt ${i} Failed`);
            if (i === retries) {
                addLog("All Retry Attempts Failed");
                throw lastError;
            }
        }
    }
}