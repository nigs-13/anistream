<?php
class executeRequest
{
    public function __construct(private Database $database)
    {}

    public function getData($table, $column, $parameters = [])
    {
        $pdo = $this->database->getPDO();
        
        $selectColumn = ($column === "all") ? "*" : "`$column`"; 
        $likeColumn = ($column === "all") ? "title" : "`$column`"; 
    
        $referenceColumn = $parameters["referenceColumn"] ?? null;
        $limit = isset($parameters["limit"]) ? (int)$parameters["limit"] : 100;
        $order = isset($parameters["order"]) && strtoupper($parameters["order"]) === "DESC" ? "DESC" : "ASC";
        $like = $parameters["like"] ?? null;
    
        $query = "SELECT $selectColumn FROM `$table`";
        $conditions = [];
        $values = [];
    
        if ($like) {
            $conditions[] = "$likeColumn LIKE ?";
            $values[] = "%$like%"; 
        }
    
        if (!empty($conditions)) {
            $query .= " WHERE " . implode(" AND ", $conditions);
        }
    
        if ($referenceColumn) {
            $query .= " ORDER BY `$referenceColumn` $order";
        }
    
        $query .= " LIMIT ?";
    
        $stmt = $pdo->prepare($query);
    
        $paramIndex = 1;
        foreach ($values as $value) {
            $stmt->bindValue($paramIndex++, $value, PDO::PARAM_STR);
        }
    
        $stmt->bindValue($paramIndex, $limit, PDO::PARAM_INT);
    
        $stmt->execute();  
        return $stmt->fetchAll(PDO::FETCH_ASSOC);        
    }
    
    public function addData($table, $data)
    {
        unset($data['type']);
        
        $columns = implode(", ", array_keys($data));
        $placeholders = implode(", ", array_fill(0, count($data), "?"));
        
        $query = "INSERT INTO `$table` ($columns) VALUES ($placeholders)";
        
        $pdo = $this->database->getPDO();
        $stmt = $pdo->prepare($query);
        
        return $stmt->execute(array_values($data));
    }
    

    public function changeData($table, $referenceColumn, $referenceValue, $valueColumn,$value)
    {
        $pdo = $this->database->getPDO();
        $query = "UPDATE `$table` SET `$valueColumn` = ? WHERE `$referenceColumn` = ?";
        $stmt = $pdo->prepare($query);
    
        if (!$stmt->execute([$value, $referenceValue])) {
            echo json_encode(["error" => "Failed to update data"]);
            return;
        }
    
        return $stmt->rowCount() > 0; 
    }

    public function deleteData($table,$referenceColumn,$referenceValue)
    {
        $pdo = $this->database->getPDO();
        $query = "DELETE FROM `$table` WHERE `$referenceColumn` = ?";
        $stmt = $pdo->prepare($query);
        return $stmt->execute([$referenceValue]);
    }
}
?>
