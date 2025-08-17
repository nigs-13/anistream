<?php

class classifyRequest
{
    public function __construct(private ExecuteRequest $executeRequest)
    {}

    public function handleRequest($method, $table,$column, $parameters)
    {
        switch ($method) {
            case 'GET':
                $this->handleGet($table,$column, $parameters);
                break;
            case 'POST':
                $this->managePost($table);
                break;
            default:
                echo json_encode(["error" => "Invalid request method"]);
        }
    }

    private function managePost($table)
    {
        $data = json_decode(file_get_contents("php://input"), true);
    
        if ($data['type'] === 'POST') {
            $this->handlePost($table);   
        }
        elseif ($data['type'] === 'PUT') {
            $this->handlePut($table);
        }
        elseif ($data['type'] === 'DELETE') {
            $this->handleDelete($table);
        }
        else {
            echo json_encode(["error" => "Invalid request method"]);
        }
    }    

    private function handleGet($table,$column,$parameters)
    {
        $records=$this->executeRequest->getData($table,$column,$parameters);
        echo json_encode($records);
    }

    private function handlePost($table)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!$data) {
            echo json_encode(["error" => "Invalid request data"]);
            return;
        }
       
        $result = $this->executeRequest->addData($table, $data);
        
        echo json_encode(["status" => $result ? "success" : "failure"]);
    }
    

    private function handlePut($table)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        if (!isset($data["valueColumn"], $data["referenceColumn"], $data["referenceValue"], $data["value"])) {
            echo json_encode(["error" => "Invalid request format"]);
            return;
        }
        $result = $this->executeRequest->changeData($table,$data["referenceColumn"],$data["referenceValue"],$data["valueColumn"], $data["value"] );
        echo json_encode(["status" => $result]);
    }

    private function handleDelete($table)
    {
        $data = json_decode(file_get_contents("php://input"), true);
        if (!isset($data["referenceColumn"],$data["referenceValue"])) {
            echo json_encode(["error" => "Invalid request format"]);
            return;
        }
        $status = $this->executeRequest->deleteData($table,$data["referenceColumn"],$data["referenceValue"]);
        echo json_encode(["status" => $status]);

    }
}

?>