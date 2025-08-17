<?php
class Database
{
    private $pdo;

    public function __construct(private $sname, private $username, private $password, private $databasename)
    {
        $this->connectToDatabase();
    }

    private function connectToDatabase()
    {
        try {
            $dsn = "mysql:host={$this->sname};dbname={$this->databasename}";
            $this->pdo = new PDO($dsn, $this->username, $this->password, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]);
        } catch (PDOException $e) {
            die(json_encode(["error" => "Database connection failed: " . $e->getMessage()]));
        }
    }

    public function getPDO()
    {
        return $this->pdo;
    }
}

?>
