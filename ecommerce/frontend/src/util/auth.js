export const saveTokens = (tokens) => {
    localStorage.setItem('accessToken', tokens.access)
    localStorage.setItem('refreshToken', tokens.refresh)
}

export const getAccessToken = () => {
    return localStorage.getItem('accessToken')
}


export const getRefreshToken = () => {
    return localStorage.getItem('refreshToken')
}

export const clearTokens = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
}


export const authFatch = async (url, options = {}) => {
    const Token = getAccessToken()    
    if (Token) {
        options.headers = {
            ...options.headers,
            'Authorization': `Bearer ${Token}`,
        }
    }   
    return fetch(url, options)
}