// LOAD TRAINS

async function loadTrains() {

    const { data, error } = await supabaseClient

        .from('trains')

        .select('*')

        .order('id', { ascending: true })

    if(error) {

        console.error(error)

        return
    }

    const table = document.getElementById(
        "trainsTable"
    )

    table.innerHTML = ""

    data.forEach(train => {

        table.innerHTML += `

            <tr>

                <td>${train.id}</td>

                <td>${train.type}</td>

                <td>${train.capacity}</td>

                <td>${train.status}</td>

                <td>

                    <button onclick="deleteTrain(${train.id})">

                        Delete

                    </button>

                </td>

            </tr>

        `
    })

    loadTrainSelect(data)
}

// ADD TRAIN

window.addTrain = async function() {

    const type = document.getElementById(
        "trainType"
    ).value

    const capacity = document.getElementById(
        "capacity"
    ).value

    const status = document.getElementById(
        "status"
    ).value

    if(!capacity) {

        alert("Complete capacity")

        return
    }

    const { error } = await supabaseClient

        .from('trains')

        .insert([
            {
                type: type,
                capacity: capacity,
                status: status
            }
        ])

    if(error) {

        console.error(error)

        alert(error.message)

        return
    }

    document.getElementById(
        "capacity"
    ).value = ""

    loadTrains()
}

// DELETE TRAIN

window.deleteTrain = async function(id) {

    const confirmDelete = confirm(
        "Delete this train?"
    )

    if(!confirmDelete) return

    const { error } = await supabaseClient

        .from('trains')

        .delete()

        .eq('id', id)

    if(error) {

        alert(error.message)

        return
    }

    loadTrains()
}

// LOAD TRAIN SELECT

function loadTrainSelect(trains) {

    const trainSelect = document.getElementById(
        "trainSelect"
    )

    trainSelect.innerHTML = ""

    trains.forEach(train => {

        trainSelect.innerHTML += `

            <option value="${train.id}">

                Train ${train.id} - ${train.type}

            </option>

        `
    })
}

// LOAD ROUTES SELECT

async function loadRoutesSelect() {

    const { data, error } = await supabaseClient

        .from('routes')

        .select('*')

    if(error) {

        console.error(error)

        return
    }

    const routeSelect = document.getElementById(
        "routeSelect"
    )

    routeSelect.innerHTML = ""

    data.forEach(route => {

        routeSelect.innerHTML += `

            <option value="${route.id}">

                ${route.name}

            </option>

        `
    })
}

// ADD CIRCULATION

window.addCirculation = async function() {

    const trainId = document.getElementById(
        "trainSelect"
    ).value

    const routeId = document.getElementById(
        "routeSelect"
    ).value

    const departure = document.getElementById(
        "departure"
    ).value

    const arrival = document.getElementById(
        "arrival"
    ).value

    if(!departure || !arrival) {

        alert("Complete all fields")

        return
    }

    const { error } = await supabaseClient

        .from('circulations')

        .insert([
            {
                train_id: trainId,
                route_id: routeId,
                departure_time: departure,
                arrival_time: arrival
            }
        ])

    if(error) {

        console.error(error)

        alert(error.message)

        return
    }

    loadCirculations()
}

// LOAD CIRCULATIONS

async function loadCirculations() {

    const { data, error } = await supabaseClient

        .from('active_trains_view')

        .select('*')

    if(error) {

        console.error(error)

        return
    }

    const table = document.getElementById(
        "circulationsTable"
    )

    table.innerHTML = ""

    data.forEach(item => {

        table.innerHTML += `

            <tr>

                <td>${item.train_id}</td>

                <td>${item.train_type}</td>

                <td>${item.route_name}</td>

                <td>${item.departure_time}</td>

                <td>${item.arrival_time}</td>

            </tr>

        `
    })
}

// INIT

loadTrains()

loadRoutesSelect()

loadCirculations()