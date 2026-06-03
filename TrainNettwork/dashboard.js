async function loadDashboard() {

    // STATIONS COUNT

    const { count: stationsCount } = await supabaseClient

        .from('stations')

        .select('*', {
            count: 'exact',
            head: true
        })

    document.getElementById(
        "stationsCount"
    ).innerText = stationsCount || 0

    // TRAINS COUNT

    const { count: trainsCount } = await supabaseClient

        .from('trains')

        .select('*', {
            count: 'exact',
            head: true
        })

    document.getElementById(
        "trainsCount"
    ).innerText = trainsCount || 0

    // ROUTES COUNT

    const { count: routesCount } = await supabaseClient

        .from('routes')

        .select('*', {
            count: 'exact',
            head: true
        })

    document.getElementById(
        "routesCount"
    ).innerText = routesCount || 0

    // CIRCULATIONS COUNT

    const { count: circulationsCount } = await supabaseClient

        .from('circulations')

        .select('*', {
            count: 'exact',
            head: true
        })

    document.getElementById(
        "circulationsCount"
    ).innerText = circulationsCount || 0

    // LOAD ROUTES TABLE

    const { data: routes, error } = await supabaseClient

        .from('routes')

        .select('*')

    if(error) {

        console.error(error)

        return
    }

    const table = document.getElementById(
        "routesTable"
    )

    table.innerHTML = ""

    routes.forEach(route => {

        table.innerHTML += `

            <tr>

                <td>${route.name}</td>

                <td>${route.total_length} km</td>

                <td>${route.type}</td>

            </tr>

        `
    })
}

loadDashboard()