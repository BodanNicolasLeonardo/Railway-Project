// LOAD ROUTES

async function loadRoutes() {

    const { data, error } = await supabaseClient

        .from('routes')

        .select('*')

        .order('id', { ascending: true })

    if(error) {

        console.error(error)

        return
    }

    const table = document.getElementById(
        "routesTable"
    )

    table.innerHTML = ""

    data.forEach(route => {

        table.innerHTML += `

            <tr>

                <td>${route.id}</td>

                <td>${route.name}</td>

                <td>${route.total_length} km</td>

                <td>${route.type}</td>

                <td>

                    <button onclick="deleteRoute(${route.id})">

                        Delete

                    </button>

                </td>

            </tr>

        `
    })

    loadRouteSelects(data)
}

// ADD ROUTE

window.addRoute = async function() {

    const name = document.getElementById(
        "routeName"
    ).value

    const type = document.getElementById(
        "routeType"
    ).value

    if(!name) {

        alert("Complete route name")

        return
    }

    const { error } = await supabaseClient

        .from('routes')

        .insert([
            {
                name: name,
                type: type
            }
        ])

    if(error) {

        console.error(error)

        alert(error.message)

        return
    }

    document.getElementById(
        "routeName"
    ).value = ""

    loadRoutes()
}

// DELETE ROUTE

window.deleteRoute = async function(id) {

    const confirmDelete = confirm(
        "Delete this route?"
    )

    if(!confirmDelete) return

    const { error } = await supabaseClient

        .from('routes')

        .delete()

        .eq('id', id)

    if(error) {

        alert(error.message)

        return
    }

    loadRoutes()
}

// LOAD ROUTE SELECT

function loadRouteSelects(routes) {

    const routeSelect = document.getElementById(
        "routeSelect"
    )

    routeSelect.innerHTML = ""

    routes.forEach(route => {

        routeSelect.innerHTML += `

            <option value="${route.id}">

                ${route.name}

            </option>

        `
    })
}

// LOAD STATIONS SELECT

async function loadStationsSelect() {

    const { data, error } = await supabaseClient

        .from('stations')

        .select('*')

    if(error) {

        console.error(error)

        return
    }

    const stationSelect = document.getElementById(
        "stationSelect"
    )

    stationSelect.innerHTML = ""

    data.forEach(station => {

        stationSelect.innerHTML += `

            <option value="${station.id}">

                ${station.name}

            </option>

        `
    })
}

// ADD STATION TO ROUTE

window.addStationToRoute = async function() {

    const routeId = document.getElementById(
        "routeSelect"
    ).value

    const stationId = document.getElementById(
        "stationSelect"
    ).value

    const order = document.getElementById(
        "stationOrder"
    ).value

    const distance = document.getElementById(
        "distance"
    ).value

    if(!order || !distance) {

        alert("Complete all fields")

        return
    }

    const { error } = await supabaseClient

        .from('route_stations')

        .insert([
            {
                route_id: routeId,
                station_id: stationId,
                station_order: order,
                distance_from_start: distance
            }
        ])

    if(error) {

        console.error(error)

        alert(error.message)

        return
    }

    document.getElementById(
        "stationOrder"
    ).value = ""

    document.getElementById(
        "distance"
    ).value = ""

    loadRouteStations()

    loadRoutes()
}

// LOAD ROUTE STATIONS

async function loadRouteStations() {

    const { data, error } = await supabaseClient

        .from('full_routes_view')

        .select('*')

    if(error) {

        console.error(error)

        return
    }

    const table = document.getElementById(
        "routeStationsTable"
    )

    table.innerHTML = ""

    data.forEach(item => {

        table.innerHTML += `

            <tr>

                <td>${item.route_name}</td>

                <td>${item.station_name}</td>

                <td>${item.station_order}</td>

                <td>${item.distance_from_start} km</td>

            </tr>

        `
    })
}

// INIT

loadRoutes()

loadStationsSelect()

loadRouteStations()