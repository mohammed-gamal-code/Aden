<div
    <?php echo e($attributes
            ->merge([
                'id' => $getId(),
            ], escape: false)
            ->merge($getExtraAttributes(), escape: false)); ?>

>
    <?php echo e($getChildSchema()); ?>

</div>
<?php /**PATH C:\Users\mhmda\Documents\Aden-freelance-main\back-end\vendor\filament\schemas\resources\views/components/grid.blade.php ENDPATH**/ ?>