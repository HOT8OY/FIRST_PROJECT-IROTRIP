// src/apis/Api.js

import axios from 'axios';

// 환경 변수에서 API 서버 URL을 가져옵니다.
const DOMAIN = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const request = async (method, url, data) => {
    return await axios({
        method,
        url: `${DOMAIN}${url}`,
        data
    })
        .then(res => res.data)
        .catch(error => {
            console.error(error);
            throw error;
        });
};