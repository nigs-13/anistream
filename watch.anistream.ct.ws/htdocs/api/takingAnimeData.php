<?php
    $animeId=$_GET["animeId"];
    $fields = 'id,title,main_picture,alternative_titles,start_date,end_date,synopsis,mean,rank,popularity,num_list_users,num_scoring_users,nsfw,created_at,updated_at,media_type,status,genres,my_list_status,num_episodes,start_season,broadcast,source,average_episode_duration,rating,pictures,background,related_anime,related_manga,recommendations,studios,statistics';
        
    $ch=curl_init();

    $url = "https://api.myanimelist.net/v2/anime/{$animeId}?fields={$fields}";
    curl_setopt($ch,CURLOPT_URL,$url);
    curl_setopt($ch,CURLOPT_RETURNTRANSFER,true);
    curl_setopt($ch,CURLOPT_HTTPHEADER,[
        'X-MAL-Client-ID: ' . '3f0c27398c0bcd573d29eeec4eceb7b1'
    ]);

    $response = curl_exec($ch);

    // Check if there was an error
    if ($response === false) {
        echo json_encode(['error' => 'cURL Error: ' . curl_error($ch)]);
        exit;
    }

    curl_close($ch);

    $responseData = json_decode($response, true); 

    if ($responseData === null) {
        echo json_encode(['error' => 'Failed to decode JSON response']);
        exit;
    }

    echo json_encode($responseData);
?>
