export async function dataFunction (url, method, body, doneMessage, errorMessage) {

  try {

    let responce;

    if (method === 'POST' || method === 'PATCH') {
      responce = await fetch(url, {
        method: method,
        headers: {
          'Content-Type':'application/json'
        }
      })
    }

      responce = await fetch(url, {
        method: method,
        headers: {
          'Content-Type':'application/json'
        },
        body: JSON.stringify(body)
      })


      if (!responce.ok) {
        console.error(`${errorMessage} - ${responce.status} ${responce.statusText}`)
        return {
                success: false,
                message: `${errorMessage} - ${responce.status} ${responce.statusText}`,
              }
      }


      const data = await responce.json()
      return data

  } catch (error) {
    console.error(`${errorMessage} - ${error.message}`)
    return {
      success: false,
      message: `${errorMessage} - ${error.message}`,
    }
  }


}