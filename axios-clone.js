// Clon de la web api fetch con los interceptores de axios

const miFetch = (() => {
  const requestInterceptors = []
  const responseInterceptors = []

  async function request(url, opciones = {}) {
    let config = {
      url,
      method: 'GET',
      headers: {},
      body: null,
      ...opciones,
    }

    for(const interceptor of requestInterceptors) {
      config = (await interceptor(config)) || config
    }

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      xhr.open(config.method, config.url)

      for(const key in config.headers) {
        xhr.setRequestHeader(key, config.headers[key])
      }

      xhr.onload = async () => {
        let respuesta = {
          ok: xhr.status >= 200 && xhr.status < 300,
          status: xhr.status,
          statusText: xhr.statusText,
          text: () => Promise.resolve(xhr.responseText),
          json: () => Promise.resolve(JSON.parse(xhr.responseText)),
        }

        for(const interceptor of responseInterceptors) {
          respuesta = (await interceptor(respuesta)) || respuesta
        }

        resolve(respuesta)
      }

      xhr.onerror = () => {
        reject(new Error('Error de red'))
      }

      xhr.send(config.body)
    })
  }

  request.interceptors = {
    request: {
      use(fn) {
        requestInterceptors.push(fn)
      },
    },
    response: {
      use(fn) {
        responseInterceptors.push(fn)
      },
    },
  }

  return request
})()