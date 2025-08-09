namespace PROJECT {
  export class CollisionDetect extends TOOLKIT.ScriptComponent {
    public collisionCounter: number = 0;
    private ballMovement: PROJECT.BallMovement = null;
    private rb: BABYLON.PhysicsBody = null;

    private velocityThreshold: number = 0.01;
    private gameOverPanel: BABYLON.TransformNode = null;
    // Babylon.js does not have TextMeshProUGUI, so use a standard mesh or GUI text
    private winTextMesh: BABYLON.GUI.TextBlock = null;
    private loseTextMesh: BABYLON.GUI.TextBlock = null;
    private advancedTexture: BABYLON.GUI.AdvancedDynamicTexture = null;
    private gameOverCheck: boolean = false;
    private button1: BABYLON.GUI.Button = null;


    constructor(transform: BABYLON.TransformNode, scene: BABYLON.Scene, properties: any = {}, alias: string = "PROJECT.CollisionDetect") {
      super(transform, scene, properties, alias);
      // if (properties && properties.velocityThreshold !== undefined) this.velocityThreshold = properties.velocityThreshold;
      // if (properties && properties.gameOverPanel) this.gameOverPanel = properties.gameOverPanel;
      // if (properties && properties.winTextMesh) this.winTextMesh = properties.winTextMesh;
      // if (properties && properties.loseTextMesh) this.loseTextMesh = properties.loseTextMesh;
    }

    protected awake(): void {
      this.advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");

      this.button1 = BABYLON.GUI.Button.CreateSimpleButton("but1", "Restart Game");
      this.button1.width = "150px"
      this.button1.height = "40px";
      this.button1.color = "white";
      this.button1.cornerRadius = 20;
      this.button1.background = "green";
      this.button1.onPointerUpObservable.add(() => {
        this.restart();
          // alert("you did it!");
      });
      this.button1.isVisible = false;
      this.advancedTexture.addControl(this.button1);

      this.winTextMesh = new BABYLON.GUI.TextBlock();
      this.winTextMesh.text = "";
      this.winTextMesh.color = "white";
      this.winTextMesh.fontSize = 30;
      this.winTextMesh.top = "-200px"; // move it above center
      this.winTextMesh.isHitTestVisible = false; 

      this.winTextMesh.isVisible = false;
      this.advancedTexture.addControl(this.winTextMesh);  

      this.loseTextMesh = new BABYLON.GUI.TextBlock();
        this.loseTextMesh.text = "You lost";
        this.loseTextMesh.color = "white";
        this.loseTextMesh.fontSize = 30;
        this.loseTextMesh.top = "-200px";
        this.loseTextMesh.isHitTestVisible = false; 
        this.loseTextMesh.isVisible = false;
        this.advancedTexture.addControl(this.loseTextMesh); 

    }

    protected start(): void {
      // Get the BallMovement component and the rigidbody
      this.ballMovement = TOOLKIT.SceneManager.FindScriptComponent(this.transform, "PROJECT.BallMovement") as PROJECT.BallMovement;
      this.rb = this.transform.physicsBody;

      // Enable collision events for this script component's rigidbody
      this.enableCollisionEvents();

      // Subscribe to the onCollisionEnterObservable to handle collision events
      this.onCollisionEnterObservable.add((otherTransform: BABYLON.TransformNode) => {
        // Use the toolkit's helper to get the tag of the other object
        if (TOOLKIT.SceneManager.GetTransformTag(otherTransform) === "Wall") {
          if (this.ballMovement.allowInput) {
            this.ballMovement.allowInput = false;
          }
          this.collisionCounter += 1;
          console.log("Collision detected with Wall! Total collisions: " + this.collisionCounter);
        }
      });
    }

    protected update(): void {
      if (!this.ballMovement.allowInput) {
        if (
          this.rb.getLinearVelocity().lengthSquared() < this.velocityThreshold &&
          this.rb.getAngularVelocity().lengthSquared() < this.velocityThreshold
        ) {
          this.gameOver();
        }
      }
    }

    private gameOver(): void {
      if (this.gameOverCheck) return; 
      console.log("Game Over! Collisions: " + this.collisionCounter);
      this.gameOverCheck = true;
      this.button1.isVisible = true;
      if (this.collisionCounter >= 1) {
          this.winTextMesh.text = "You Win with " + this.collisionCounter + " collisions!";
          this.winTextMesh.isVisible = true;
      } else {
        this.loseTextMesh.isVisible = true;
      }

    }

    public restart(): void {
      this.button1.isVisible = false;
      this.transform.position = this.ballMovement.initialPosition.clone();
      this.ballMovement.allowInput = true;
      this.collisionCounter = 0;
      this.loseTextMesh.isVisible = false;
      this.winTextMesh.isVisible = false;
      this.gameOverCheck = false;
    }
    
    // The onCollisionEnter method is replaced by the observable subscription in start()
  }
}