<?php

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Waypoints get pruned, so their cells are kept here permanently (one row per distinct cell).
        Schema::create('waypoint_h3_cells', function (Blueprint $table) {
            $table->foreignIdFor(User::class)->constrained()->cascadeOnDelete();
            $table->bigInteger('cell');

            $table->primary(['user_id', 'cell']);
        });

        // One compact bigint[] per post, so deleting a post drops exactly its cells via the cascade.
        Schema::create('post_h3_cells', function (Blueprint $table) {
            $table->foreignIdFor(Post::class)->primary()->constrained()->cascadeOnDelete();
            $table->rawColumn('cells', 'bigint[]');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('post_h3_cells');
        Schema::dropIfExists('waypoint_h3_cells');
    }
};
