async function loadStations() {

    const { data, error } = await supabaseClient

        .from('stations')

        .select('*')

        .order('id', { ascending: true })

    if(error) {

        console.error(error)

        return
    }

    const table = document.getElementById("stationsTable")

    table.innerHTML = ""

    data.forEach(station => {

        table.innerHTML += `

            <tr>

                <td>${station.id}</td>

                <td>${station.name}</td>

                <td>${station.city}</td>

                <td>${station.type}</td>

                <td>${station.number_of_lines}</td>

                <td>

                    <button onclick="deleteStation(${station.id})">

                        Delete

                    </button>

                </td>

            </tr>

        `
    })
}

async function addStation() {

    const name = document.getElementById("name").value

    const city = document.getElementById("city").value

    const type = document.getElementById("type").value

    const lines = document.getElementById("lines").value

    if(!name || !city || !lines) {

        alert("Please complete all fields")

        return
    }

    const { error } = await supabaseClient

        .from('stations')

        .insert([
            {
                name: name,
                city: city,
                type: type,
                number_of_lines: lines
            }
        ])

    if(error) {

        console.error(error)

        alert(error.message)

        return
    }

    // CLEAR FORM

    document.getElementById("name").value = ""

    document.getElementById("city").value = ""

    document.getElementById("lines").value = ""

    // RELOAD TABLE

    loadStations()
}

async function deleteStation(id) {

    const confirmDelete = confirm(
        "Delete this station?"
    )

    if(!confirmDelete) return

    const { error } = await supabaseClient

        .from('stations')

        .delete()

        .eq('id', id)

    if(error) {

        alert(error.message)

        return
    }

    loadStations()
}

loadStations()