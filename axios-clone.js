// Clon de la web api fetch 

function miFetch(url, opciones = {}) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest()

        xhr.open(opciones.method || 'GET', url)

        if(opciones.headers) {
            for(const key in opciones.headers) {
                xhr.setRequestHeader(key, opciones.headers[key])
            }
        }

        xhr.onload = () => {
            const respuesta = {
                ok: xhr.status >= 200 && xhr.status < 300,
                status: xhr.status,
                statusText: xhr.statusText,
                text: () => Promise.resolve(xhr.responseText),
                json: () => Promise.resolve(JSON.parse(xhr.responseText))
            }

            resolve(respuesta)
        }

        xhr.onerror = () => {
            reject(new Error('Error de red'))
        }

        xhr.send(opciones.body || null)
    })
}