const api = axios.create({ baseURL: 'https://api.thecatapi.com/v1'})
api.defaults.headers.common['x-api-key'] = 'live_Yw2kgecEWUo759cAq2sIVVtjyEmP209GGPwd9AQ62FYPDdjPEdzOLN87dp1jtl43'
const API_URL_BASE = 'https://api.thecatapi.com/v1'
const API_URL_FAVORITES = 'https://api.thecatapi.com/v1/favourites'
const API_KEY = 'live_Yw2kgecEWUo759cAq2sIVVtjyEmP209GGPwd9AQ62FYPDdjPEdzOLN87dp1jtl43'
const spanError = document.getElementById('error')

const errorMessages = {
    400: 'Hubo un problema con la información enviada. Por favor revisa e inténtalo de nuevo.',
    401: 'Necesitas iniciar sesión para ver este contenido.',
    402: 'El servicio requiere una suscripción activa. Por favor actualiza tu plan.',
    404: 'Ups, parece que esta página no existe.',
    500: 'Parece que hubo un problema con nuestros servidores. Intenta de nuevo más tarde.'
}

async function loadRandomMichis() {
    const res = await fetch(`${API_URL_BASE}/images/search?limit=6`)

    const data = await res.json()

    if(!res.ok) {
        const userMessage = errorMessages[res.status] || `Hubo un error inesperado (${res.status}: ${data.message})`
        spanError.innerText = userMessage
    } else {
        data.forEach((michi, index) => {
            const img = document.getElementById(`img${index + 1}`)
            const btn = document.getElementById(`btn${index + 1}`)

            if(img && btn) {
                img.src = michi.url
                btn.onclick = () => saveFavoriteMichi(michi.id)
            }
        })
        loadFavoriteMichis()
    }
}

async function loadFavoriteMichis() {
    const res = await fetch(API_URL_FAVORITES, {
        headers: {
            'x-api-key': API_KEY
        }
    })

    const data = await res.json()

    if(!res.ok) {
        const userMessage = errorMessages[res.status] || `Hubo un error inesperado (${res.status}: ${data.message}`
        spanError.innerText = userMessage
    } else {
        const section = document.getElementById('favoriteMichis')
        section.innerHTML = ''

        data.forEach(michi => {
            const article = document.createElement('article')
            const img = document.createElement('img')
            const btn = document.createElement('button')
            const btnText = document.createTextNode('Sacar al michi de favoritos')

            img.src = michi.image.url
            img.width = 150
            btn.appendChild(btnText)
            btn.onclick = () => deleteFavoriteMichi(michi.id)
            article.appendChild(img)
            article.appendChild(btn)
            section.appendChild(article)
        })
    }

    document.getElementById('reload').onclick = loadRandomMichis
}

async function saveFavoriteMichi(id) {
    // const res = await fetch(API_URL_FAVORITES, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'x-api-key': API_KEY
    //     },
    //     body: JSON.stringify({
    //         image_id: id
    //     })
    // })

    // const data = await res.json()

    const res = await api.post('/favourites', {
        image_id: id
    })

    // if(!res.ok) {
    //     const userMessage = errorMessages[res.status] || `Hubo un error inesperado (${res.status}: ${data.message})`
    //     spanError.innerText = userMessage
    // } else {
    //     loadFavoriteMichis()
    // }

    if(!status.ok) {
        const userMessage = errorMessages[res.status] || `Hubo un error inesperado (${status}: ${data.message})`
        spanError.innerText = userMessage
    } else {
        loadFavoriteMichis()
    }
}

async function deleteFavoriteMichi(id) {
     const res = await fetch(`${API_URL_FAVORITES}/${id}`, {
        method: 'DELETE',
        headers: {
            'x-api-key': API_KEY
        }
    })

    const data = await res.json()

    if(!res.ok) {
        const userMessage = errorMessages[res.status] || `Hubo un error inesperado (${res.status}: ${data.message})`
        spanError.innerText = userMessage
    } else {
        loadFavoriteMichis()
    }
}

async function uploadingMichi() {
    const form = document.getElementById('uploadingForm')
    const formData = new FormData(form)

    const res = await fetch(`${API_URL_BASE}/images/upload`, {
        method: 'POST',
        headers: {
            'x-api-key': API_KEY
        },
        body: formData
    })

    const data = await res.json()

    if(!res.ok) {
        const userMessage = errorMessages[res.status] || `Hubo un error inesperado (${res.status}: ${data.message})`
        spanError.innerText = userMessage
    } else {
        form.reset()
        preview.src = ''
        preview.style.display = 'none'
        saveFavoriteMichi(data.id)
    }
}

function showMiniature() {
    const inputFile = document.getElementById('file')
    const preview = document.getElementById('preview')
    const archivo = inputFile.files[0]

    if(!archivo) {
        preview.src = ''
        preview.style.display = 'none'

        return
    }

    const url = URL.createObjectURL(archivo)
    preview.src = url
    preview.style.display = 'block'
}

function closeMiniature(e) {
    const form = document.getElementById('uploadingForm')
    const preview = document.getElementById('preview')
    const inputFile = document.getElementById('file')

    if(!form.contains(event.target) && preview.style.display === 'block') {
        preview.src = ''
        preview.style.display = 'none'
        inputFile.value = ''
    }
}

document.addEventListener('click', closeMiniature)

loadRandomMichis()
loadFavoriteMichis()