class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        // Dictionary to match 
        const tryMatch = {
            "{":"}", 
            "(":")", 
            "[":"]",
        }

        let placeholder = []
        //i want to iterate through the array s 

        for (let i = 0; i < s.length ; i++ ){
            if (s[i]!=="}"&& s[i]!=="]" && s[i]!==")") {
                placeholder.push(s[i])
            } else if (placeholder.length > 0) {
                const top = placeholder[placeholder.length - 1]; 
                if (tryMatch[top]===s[i]) {
                    placeholder.pop(); 
                } else {return false}
            } else if(s[i]==="}" || s[i]==="]" || s[i]===")"){
            const top = placeholder[placeholder.length - 1]; 
  if (tryMatch[top]===s[i]) {
                    placeholder.pop(); 
                } else {return false}
                }

        }
        return placeholder.length === 0 
        
    }
}
